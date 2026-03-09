import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Smartphone, CreditCard, Building2, Loader2, CheckCircle2, Printer, Download, Zap, Flame, Droplets, Lock, ShieldCheck } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import { TricolorStripe,AnimatedAshokaChakra, GovtFooter } from '@/components/kiosk/GovtBranding';
import { mockBills, mockConsumptionData } from '@/data/mockData';
import { savePayment } from '@/lib/backend';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type UtilityType = 'electricity' | 'gas' | 'municipal';
const utilityIcons: Record<UtilityType, React.ElementType> = { electricity: Zap, gas: Flame, municipal: Droplets };
const utilityColors: Record<UtilityType, string> = { electricity: '#f59e0b', gas: '#f97316', municipal: '#0ea5e9' };
const utilityDepts: Record<UtilityType, string> = {
  electricity: 'Central Electricity Authority • विद्युत प्राधिकरण',
  gas: 'Gas Authority of India • गैस प्राधिकरण',
  municipal: 'Municipal Corporation • नगर निगम',
};

const BillPage = () => {
  const { utility } = useParams<{ utility: string }>();
  const { t } = useLanguage();
  const { isAuthenticated, citizen } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState('');

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);

  const key = (utility || 'electricity') as UtilityType;
  const bill = mockBills[key];
  const consumption = mockConsumptionData[key];
  const Icon = utilityIcons[key];
  const txnId = `TXN-${Date.now().toString(36).toUpperCase()}`;
  const receiptNo = `RCP-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;

  const handlePay = async () => {
    if (!paymentMethod) return;
    setStep('processing');
    await new Promise(r => setTimeout(r, 2500));
    
    // Save payment to backend
    await savePayment({
      transactionId: txnId,
      receiptNo,
      citizenId: citizen?.id || '',
      citizenName: citizen?.name || '',
      department: utilityDepts[key],
      serviceType: `${key} Bill Payment`,
      amount: bill.totalAmount,
      paymentMethod,
      billDetails: {
        accountNo: bill.accountNo,
        billNo: bill.billNo,
        unitsConsumed: bill.unitsConsumed,
        billDate: bill.billDate,
      },
    });
    
    setStep('success');
  };

  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <main className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>

        <AnimatePresence mode="wait">
          {step === 'details' && (
            <motion.div key="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Icon className="h-6 w-6" style={{ color: utilityColors[key] }} />
                    <CardTitle>{t.bill.title} — {t.dashboard[key]}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-muted-foreground">Account:</span> {bill.accountNo}</div>
                    <div><span className="text-muted-foreground">Bill No:</span> {bill.billNo}</div>
                    <div><span className="text-muted-foreground">Bill Date:</span> {bill.billDate}</div>
                    <div><span className="text-muted-foreground">Due Date:</span> {bill.dueDate}</div>
                    <div><span className="text-muted-foreground">Previous Reading:</span> {bill.previousReading}</div>
                    <div><span className="text-muted-foreground">Current Reading:</span> {bill.currentReading}</div>
                    <div className="col-span-2"><span className="text-muted-foreground">{t.bill.consumption}:</span> <strong>{bill.unitsConsumed} {t.common.units}</strong></div>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="mb-2 font-semibold">{t.bill.breakdown}</h4>
                    {bill.breakdown.map((item, i) => (
                      <div key={i} className="flex justify-between py-1 text-sm">
                        <span>{item.item}</span><span>₹{item.amount}</span>
                      </div>
                    ))}
                    <Separator className="my-2" />
                    <div className="flex justify-between text-lg font-bold">
                      <span>{t.bill.total}</span><span>₹{bill.totalAmount}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">{t.bill.consumption} — 6 Month Trend</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={consumption}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" /><YAxis /><Tooltip />
                      <Bar dataKey="units" fill={utilityColors[key]} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {bill.status === 'unpaid' && (
                <Button className="h-14 w-full text-lg kiosk-touch-target" onClick={() => setStep('payment')}>
                  💳 {t.bill.pay} — ₹{bill.totalAmount}
                </Button>
              )}
              {bill.status === 'paid' && (
                <Badge className="w-full justify-center py-3 text-base" variant="secondary">
                  <CheckCircle2 className="mr-2 h-5 w-5" /> Already Paid
                </Badge>
              )}
            </motion.div>
          )}

          {step === 'payment' && (
            <motion.div key="payment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card className="border-2 overflow-hidden">
                <div className="bg-[hsl(220,60%,18%)] text-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">{t.dashboard[key]} Bill</p>
                      <p className="text-2xl font-bold">₹{bill.totalAmount}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-400" />
                      <span className="text-xs text-green-400">{t.bill.razorpaySecure}</span>
                    </div>
                  </div>
                  <p className="text-xs opacity-50 mt-1">{bill.consumerName} • {bill.accountNo}</p>
                </div>

                <CardContent className="space-y-3 pt-5">
                  <p className="text-sm font-medium text-muted-foreground mb-2">{t.bill.paymentMethod}</p>
                  {[
                    { id: 'upi', label: t.bill.upi, icon: Smartphone, desc: 'GPay, PhonePe, Paytm, BHIM' },
                    { id: 'card', label: t.bill.card, icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
                    { id: 'netbanking', label: t.bill.netBanking, icon: Building2, desc: 'SBI, HDFC, ICICI, PNB...' },
                  ].map(m => (
                    <Button
                      key={m.id}
                      variant={paymentMethod === m.id ? 'default' : 'outline'}
                      className={`h-16 w-full justify-start text-left kiosk-touch-target ${paymentMethod === m.id ? 'ring-2 ring-primary' : ''}`}
                      onClick={() => setPaymentMethod(m.id)}
                    >
                      <m.icon className="mr-3 h-6 w-6 shrink-0" />
                      <div>
                        <p className="font-medium">{m.label}</p>
                        <p className="text-xs opacity-60">{m.desc}</p>
                      </div>
                    </Button>
                  ))}

                  <Separator />

                  <div className="flex justify-between items-center text-lg font-bold py-2">
                    <span>{t.bill.total}</span>
                    <span>₹{bill.totalAmount}</span>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="h-14 flex-1 kiosk-touch-target" onClick={() => setStep('details')}>
                      {t.common.back}
                    </Button>
                    <Button
                      className="h-14 flex-1 kiosk-touch-target"
                      style={{ background: 'hsl(220 60% 18%)' }}
                      onClick={handlePay}
                      disabled={!paymentMethod}
                    >
                      <ShieldCheck className="mr-2 h-5 w-5" />
                      {t.common.confirm} — ₹{bill.totalAmount}
                    </Button>
                  </div>

                  <p className="text-center text-xs text-muted-foreground pt-2">
                    <Lock className="inline h-3 w-3 mr-1" />
                    {t.bill.poweredBy} Razorpay • 256-bit SSL Encrypted
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <Loader2 className="h-16 w-16 animate-spin text-secondary" />
                <Lock className="h-6 w-6 text-secondary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="mt-4 text-xl font-semibold">{t.bill.processing}</p>
              <p className="text-sm text-muted-foreground mt-1">Do not close this screen</p>
            </motion.div>
          )}

          {/* Professional Receipt */}
          {step === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="border-2 overflow-hidden max-w-lg mx-auto">
                <TricolorStripe />
                <div className="bg-[hsl(220,60%,18%)] text-white text-center py-3 px-4">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <AnimatedAshokaChakra size={28} />
                    <span className="font-bold text-sm">{t.receipt?.govtOfIndia || 'Government of India'}</span>
                  </div>
                  {/* <p className="text-xs opacity-70">{utilityDepts[key]}</p> */}
                  <p className="text-xs opacity-70">{t.receipt?.department || 'Payment Receipt'}</p>
                </div>

                <CardContent className="py-6">
                  <div className="text-center mb-4">
                    <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-2" />
                    <h2 className="text-xl font-bold text-emerald-600">{t.bill.success}</h2>
                    <p className="text-sm font-semibold mt-1">{t.receipt?.officialReceipt || 'Official Payment Receipt'}</p>
                  </div>

                  <Separator className="my-3" />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between bg-muted/50 p-2 rounded"><span className="text-muted-foreground">{t.receipt?.receiptNo || 'Receipt No'}</span><span className="font-mono font-bold">{receiptNo}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">{t.bill.transactionId}</span><span className="font-mono">{txnId}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">{t.receipt?.dateTime || 'Date & Time'}</span><span>{new Date().toLocaleString('en-IN')}</span></div>
                    <Separator className="my-2" />
                    <div className="flex justify-between"><span className="text-muted-foreground">{t.receipt?.consumerName || 'Consumer Name'}</span><span className="font-semibold">{citizen?.name}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">{t.receipt?.accountNo || 'Account No'}</span><span>{bill.accountNo}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">{t.receipt?.serviceType || 'Service Type'}</span><span>{t.dashboard[key]}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Bill No.</span><span>{bill.billNo}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Units Consumed</span><span>{bill.unitsConsumed}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Bill Period</span><span>{bill.billDate} to {bill.dueDate}</span></div>
                    <Separator className="my-2" />
                    <div className="flex justify-between text-base font-bold">
                      <span>{t.receipt?.amountPaid || 'Amount Paid'}</span>
                      <span className="text-emerald-600">₹{bill.totalAmount}</span>
                    </div>
                    <div className="flex justify-between"><span className="text-muted-foreground">{t.receipt?.paymentMode || 'Payment Mode'}</span><span className="capitalize">{paymentMethod}</span></div>
                  </div>

                  <Separator className="my-3" />

                  <div className="text-center text-xs text-muted-foreground space-y-1">
                    <p className="flex items-center justify-center gap-1">
                      <ShieldCheck className="h-3 w-3 text-emerald-500" />
                      {t.receipt?.digitalSignature || 'Digitally Verified — No signature required'}
                    </p>
                    <p>{t.receipt?.disclaimer || 'This is a computer-generated receipt.'}</p>
                  </div>

                  <div className="mt-4 flex gap-3 justify-center">
                    <Button variant="outline" className="kiosk-touch-target" onClick={() => window.print()}>
                      <Printer className="mr-2 h-4 w-4" /> {t.bill.print}
                    </Button>
                    <Button variant="outline" className="kiosk-touch-target">
                      <Download className="mr-2 h-4 w-4" /> {t.bill.download}
                    </Button>
                  </div>
                  <Button className="mt-3 w-full kiosk-touch-target" onClick={() => navigate('/dashboard')}>
                    🏠 {t.common.home}
                  </Button>
                </CardContent>
                <TricolorStripe />
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <GovtFooter />
    </div>
  );
};

export default BillPage;
