import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Building2, CheckCircle2, Loader2, Lock, Printer, Download, ShieldCheck, Smartphone, CreditCard, Building } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import { TricolorStripe, AshokaEmblem, GovtFooter } from '@/components/kiosk/GovtBranding';
import { mockPropertyTax } from '@/data/mockData';
import { savePayment } from '@/lib/backend';

const PropertyTaxPage = () => {
  const { t } = useLanguage();
  const { isAuthenticated, citizen } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState('');

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);
  if (!isAuthenticated) return null;

  const tax = mockPropertyTax;
  const txnId = `TXN-PT-${Date.now().toString(36).toUpperCase()}`;
  const receiptNo = `RCP-PT-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;

  const handlePay = async () => {
    if (!paymentMethod) return;
    setStep('processing');
    await new Promise(r => setTimeout(r, 2500));
    
    await savePayment({
      transactionId: txnId,
      receiptNo,
      citizenId: citizen?.id || '',
      citizenName: citizen?.name || '',
      department: 'Municipal Corporation - Property Tax',
      serviceType: 'Property Tax Payment',
      amount: tax.totalAmount,
      paymentMethod,
      billDetails: {
        assessmentNo: tax.assessmentNo,
        propertyAddress: tax.propertyAddress,
        propertyType: tax.propertyType,
        builtUpArea: tax.builtUpArea,
      },
    });
    
    setStep('success');
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <main className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>
        <div className="flex items-center gap-2 mb-6">
          <Building2 className="h-7 w-7 text-emerald-600" />
          <h2 className="text-2xl font-bold">{t.departments.propertyTax}</h2>
        </div>

        <AnimatePresence mode="wait">
          {step === 'details' && (
            <motion.div key="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{t.departments.propertyTax} Assessment</CardTitle>
                    {tax.status === 'unpaid' && <Badge variant="destructive">Unpaid</Badge>}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-muted-foreground">{t.departments.assessmentNo}:</span> <strong>{tax.assessmentNo}</strong></div>
                    <div><span className="text-muted-foreground">{t.departments.ownerName}:</span> <strong>{tax.ownerName}</strong></div>
                    <div className="col-span-2"><span className="text-muted-foreground">{t.service.addressLine}:</span> <strong>{tax.propertyAddress}</strong></div>
                    <div><span className="text-muted-foreground">{t.departments.propertyType}:</span> <strong>{tax.propertyType}</strong></div>
                    <div><span className="text-muted-foreground">Built-up Area:</span> <strong>{tax.builtUpArea}</strong></div>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="mb-2 font-semibold">{t.bill.breakdown}</h4>
                    {tax.breakdown.map((item, i) => (
                      <div key={i} className="flex justify-between py-1 text-sm">
                        <span>{item.item}</span><span>₹{item.amount}</span>
                      </div>
                    ))}
                    <Separator className="my-2" />
                    <div className="flex justify-between text-lg font-bold">
                      <span>{t.bill.total}</span><span>₹{tax.totalAmount}</span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Due Date: <strong>{tax.dueDate}</strong> • Last Paid: {tax.lastPaidDate} (₹{tax.lastPaidAmount})
                  </div>
                </CardContent>
              </Card>

              {tax.status === 'unpaid' && (
                <Button className="h-14 w-full text-lg kiosk-touch-target" onClick={() => setStep('payment')}>
                  {t.departments.payTax} — ₹{tax.totalAmount}
                </Button>
              )}
            </motion.div>
          )}

          {step === 'payment' && (
            <motion.div key="payment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Card className="border-2 overflow-hidden">
                <div className="bg-[hsl(220,60%,18%)] text-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">{t.departments.propertyTax}</p>
                      <p className="text-2xl font-bold">₹{tax.totalAmount}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-400" />
                      <span className="text-xs text-green-400">{t.bill.razorpaySecure}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="space-y-3 pt-5">
                  {[
                    { id: 'upi', label: t.bill.upi, icon: Smartphone },
                    { id: 'card', label: t.bill.card, icon: CreditCard },
                    { id: 'netbanking', label: t.bill.netBanking, icon: Building },
                  ].map(m => (
                    <Button key={m.id} variant={paymentMethod === m.id ? 'default' : 'outline'} className="h-14 w-full justify-start kiosk-touch-target" onClick={() => setPaymentMethod(m.id)}>
                      <m.icon className="mr-3 h-5 w-5" />{m.label}
                    </Button>
                  ))}
                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="h-14 flex-1 kiosk-touch-target" onClick={() => setStep('details')}>{t.common.back}</Button>
                    <Button className="h-14 flex-1 kiosk-touch-target" style={{ background: 'hsl(220 60% 18%)' }} onClick={handlePay} disabled={!paymentMethod}>
                      <ShieldCheck className="mr-2 h-5 w-5" />{t.common.confirm}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
              <p className="mt-4 text-xl font-semibold">{t.bill.processing}</p>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="border-2 overflow-hidden max-w-lg mx-auto">
                <TricolorStripe />
                <div className="bg-[hsl(220,60%,18%)] text-white text-center py-3 px-4">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <AshokaEmblem size={28} />
                    <span className="font-bold text-sm">Government of India</span>
                  </div>
                  <p className="text-xs opacity-70">Municipal Corporation • नगर निगम</p>
                  <p className="text-xs opacity-70">Property Tax Payment Receipt</p>
                </div>

                <CardContent className="py-6">
                  <div className="text-center mb-4">
                    <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-2" />
                    <h2 className="text-xl font-bold text-emerald-600">{t.bill.success}</h2>
                  </div>
                  <Separator className="my-3" />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between bg-muted/50 p-2 rounded"><span className="text-muted-foreground">Receipt No</span><span className="font-mono font-bold">{receiptNo}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Transaction ID</span><span className="font-mono">{txnId}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Date & Time</span><span>{new Date().toLocaleString('en-IN')}</span></div>
                    <Separator className="my-2" />
                    <div className="flex justify-between"><span className="text-muted-foreground">Owner Name</span><span className="font-semibold">{citizen?.name}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Assessment No</span><span>{tax.assessmentNo}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Property</span><span className="text-right max-w-[60%]">{tax.propertyAddress}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Type</span><span>{tax.propertyType} • {tax.builtUpArea}</span></div>
                    <Separator className="my-2" />
                    {tax.breakdown.map((item, i) => (
                      <div key={i} className="flex justify-between text-xs"><span className="text-muted-foreground">{item.item}</span><span>₹{item.amount}</span></div>
                    ))}
                    <Separator className="my-2" />
                    <div className="flex justify-between text-base font-bold">
                      <span>Total Paid</span>
                      <span className="text-emerald-600">₹{tax.totalAmount}</span>
                    </div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Payment Mode</span><span className="capitalize">{paymentMethod}</span></div>
                  </div>
                  <Separator className="my-3" />
                  <div className="text-center text-xs text-muted-foreground">
                    <p className="flex items-center justify-center gap-1"><ShieldCheck className="h-3 w-3 text-emerald-500" /> Digitally Verified</p>
                  </div>
                  <div className="mt-4 flex gap-3 justify-center">
                    <Button variant="outline" className="kiosk-touch-target" onClick={() => window.print()}><Printer className="mr-2 h-4 w-4" /> Print</Button>
                    <Button variant="outline" className="kiosk-touch-target"><Download className="mr-2 h-4 w-4" /> Download</Button>
                  </div>
                  <Button className="mt-3 w-full kiosk-touch-target" onClick={() => navigate('/dashboard')}>🏠 {t.common.home}</Button>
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

export default PropertyTaxPage;
