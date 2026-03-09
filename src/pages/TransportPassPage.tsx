import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Bus, CheckCircle2, RefreshCw, QrCode, Loader2 } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import SuccessReceipt from '@/components/kiosk/SuccessReceipt';
import { saveApplication } from '@/lib/backend';
import { mockTransportPasses } from '@/data/mockData';

const TransportPassPage = () => {
  const { t } = useLanguage();
  const { isAuthenticated, citizen } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [passType, setPassType] = useState('');
  const [fullName, setFullName] = useState('');
  const [route, setRoute] = useState('');
  const [phone, setPhone] = useState('');
  const [appId, setAppId] = useState('');

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);
  if (!isAuthenticated) return null;

  const handleSubmit = async () => {
    if (!passType) return;
    setSubmitting(true);
    const id = `TP-${Date.now().toString(36).toUpperCase()}`;
    setAppId(id);
    await saveApplication({
      applicationId: id,
      citizenId: citizen?.id || '',
      citizenName: citizen?.name || fullName,
      citizenPhone: phone,
      department: 'Urban Transport Department',
      serviceType: `Transport Pass - ${passType}`,
      formData: { passType, fullName, route, phone },
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <KioskHeader />
        <main className="flex-1 flex items-center justify-center p-6">
          <SuccessReceipt
            applicationId={appId}
            department="Urban Transport Department"
            departmentHindi="शहरी परिवहन विभाग"
            serviceType={`Transport Pass - ${passType}`}
            citizenName={citizen?.name || fullName}
            formDetails={[
              { label: 'Pass Type', value: passType },
              { label: 'Full Name', value: fullName || citizen?.name || 'N/A' },
              { label: 'Route / Zone', value: route || 'N/A' },
              { label: 'Phone', value: phone || 'N/A' },
              { label: 'Aadhaar', value: citizen?.aadhaar || 'N/A' },
            ]}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <main className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>
        <div className="flex items-center gap-2 mb-6">
          <Bus className="h-7 w-7 text-indigo-500" />
          <h2 className="text-2xl font-bold">{t.departments.transportPass}</h2>
        </div>

        <Tabs defaultValue="apply">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="apply" className="kiosk-touch-target">{t.departments.applyPass}</TabsTrigger>
            <TabsTrigger value="existing" className="kiosk-touch-target">{t.departments.renewPass}</TabsTrigger>
          </TabsList>

          <TabsContent value="apply">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <Label className="text-base">{t.departments.passType}</Label>
                  <Select value={passType} onValueChange={setPassType}>
                    <SelectTrigger className="h-12 mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bus">{t.departments.busPass}</SelectItem>
                      <SelectItem value="metro">{t.departments.metroPass}</SelectItem>
                      <SelectItem value="monthly">{t.departments.monthlyPass}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>{t.service.fullName}</Label><Input className="h-12 mt-1" value={fullName} onChange={e => setFullName(e.target.value)} /></div>
                <div><Label>Route / Zone</Label><Input className="h-12 mt-1" placeholder="e.g., Navi Mumbai - CST" value={route} onChange={e => setRoute(e.target.value)} /></div>
                <div><Label>{t.service.phone}</Label><Input className="h-12 mt-1" inputMode="numeric" value={phone} onChange={e => setPhone(e.target.value)} /></div>
                <Button className="w-full h-14 text-lg kiosk-touch-target" onClick={handleSubmit} disabled={!passType || submitting}>
                  {submitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                  {submitting ? 'Submitting...' : t.service.submit}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="existing">
            <div className="space-y-3">
              {mockTransportPasses.map(pass => (
                <Card key={pass.id} className="kiosk-card-hover">
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-semibold">{pass.type} — {pass.route}</p>
                        <p className="text-xs text-muted-foreground">Valid: {pass.validFrom} to {pass.validTo}</p>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-700"><CheckCircle2 className="mr-1 h-3 w-3" /> {pass.status}</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="kiosk-touch-target flex-1">
                        <QrCode className="h-4 w-4 mr-1" /> Show QR
                      </Button>
                      <Button size="sm" variant="outline" className="kiosk-touch-target flex-1">
                        <RefreshCw className="h-4 w-4 mr-1" /> {t.departments.renewPass}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default TransportPassPage;
