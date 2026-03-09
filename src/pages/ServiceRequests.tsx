import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Upload, Zap, Flame, Droplets } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import { useEffect } from 'react';

const ServiceRequests = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [serviceType, setServiceType] = useState('');
  const [utility, setUtility] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', phone: '', email: '', address: '', city: '', pincode: '' });

  useEffect(() => {
    if (!isAuthenticated) navigate('/auth');
  }, [isAuthenticated, navigate]);

  const steps = [t.service.personalDetails, t.service.address, t.service.documents, t.service.review];
  const requestId = `SR-${Date.now().toString(36).toUpperCase()}`;

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (!isAuthenticated) return null;

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <KioskHeader />
        <main className="flex-1 flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="border-2 border-emerald-200 bg-emerald-50/50 max-w-md">
              <CardContent className="flex flex-col items-center py-8">
                <CheckCircle2 className="h-20 w-20 text-emerald-500 mb-4" />
                <h2 className="text-2xl font-bold mb-2">{t.service.submitted}</h2>
                <p className="text-muted-foreground mb-4">{t.service.requestId}: <span className="font-mono font-bold">{requestId}</span></p>
                <Button className="kiosk-touch-target" onClick={() => navigate('/dashboard')}>{t.common.home}</Button>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  if (!serviceType) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <KioskHeader />
        <main className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
          <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
          </Button>
          <h2 className="text-2xl font-bold mb-6">{t.service.title}</h2>

          <div className="mb-6">
            <Label className="text-base mb-2 block">Select Utility</Label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'electricity', icon: Zap, label: t.dashboard.electricity, color: 'text-amber-500' },
                { id: 'gas', icon: Flame, label: t.dashboard.gas, color: 'text-orange-500' },
                { id: 'municipal', icon: Droplets, label: t.dashboard.municipal, color: 'text-sky-500' },
              ].map(u => (
                <Button
                  key={u.id}
                  variant={utility === u.id ? 'default' : 'outline'}
                  className="h-20 flex-col gap-1 kiosk-touch-target"
                  onClick={() => setUtility(u.id)}
                >
                  <u.icon className={`h-6 w-6 ${utility === u.id ? '' : u.color}`} />
                  <span className="text-sm">{u.label}</span>
                </Button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { id: 'new_connection', label: t.service.newConnection },
              { id: 'meter_reading', label: t.service.meterReading },
              { id: 'name_change', label: t.service.nameChange },
            ].map(s => (
              <Button
                key={s.id}
                variant="outline"
                className="h-20 text-lg kiosk-touch-target kiosk-card-hover"
                onClick={() => { if (utility) setServiceType(s.id); }}
                disabled={!utility}
              >
                {s.label}
              </Button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <main className="flex-1 p-4 md:p-6 max-w-2xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => setServiceType('')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            {steps.map((s, i) => (
              <span key={i} className={i <= currentStep ? 'text-primary font-semibold' : ''}>{t.service.step} {i + 1}</span>
            ))}
          </div>
          <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
          <p className="mt-2 text-lg font-semibold">{steps[currentStep]}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Card>
              <CardContent className="pt-6 space-y-4">
                {currentStep === 0 && (
                  <>
                    <div><Label>{t.service.fullName}</Label><Input className="h-12 text-base mt-1" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} /></div>
                    <div><Label>{t.service.phone}</Label><Input className="h-12 text-base mt-1" inputMode="numeric" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} /></div>
                    <div><Label>{t.service.email}</Label><Input className="h-12 text-base mt-1" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} /></div>
                  </>
                )}
                {currentStep === 1 && (
                  <>
                    <div><Label>{t.service.addressLine}</Label><Input className="h-12 text-base mt-1" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} /></div>
                    <div><Label>{t.service.city}</Label><Input className="h-12 text-base mt-1" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} /></div>
                    <div><Label>{t.service.pincode}</Label><Input className="h-12 text-base mt-1" inputMode="numeric" value={formData.pincode} onChange={e => setFormData({...formData, pincode: e.target.value})} /></div>
                  </>
                )}
                {currentStep === 2 && (
                  <div className="space-y-4">
                    <p className="text-muted-foreground">{t.service.uploadDoc}</p>
                    {['ID Proof (Aadhaar)', 'Address Proof', 'Passport Photo'].map(doc => (
                      <Button key={doc} variant="outline" className="w-full h-14 justify-start kiosk-touch-target">
                        <Upload className="mr-2 h-5 w-5" /> {doc}
                      </Button>
                    ))}
                  </div>
                )}
                {currentStep === 3 && (
                  <div className="space-y-2 text-sm">
                    <h4 className="font-semibold text-base">{t.service.review}</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div><span className="text-muted-foreground">{t.service.fullName}:</span> {formData.fullName || '—'}</div>
                      <div><span className="text-muted-foreground">{t.service.phone}:</span> {formData.phone || '—'}</div>
                      <div><span className="text-muted-foreground">{t.service.email}:</span> {formData.email || '—'}</div>
                      <div><span className="text-muted-foreground">{t.service.city}:</span> {formData.city || '—'}</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex gap-3">
          {currentStep > 0 && (
            <Button variant="outline" className="h-14 flex-1 kiosk-touch-target" onClick={() => setCurrentStep(s => s - 1)}>
              {t.service.previous}
            </Button>
          )}
          {currentStep < steps.length - 1 ? (
            <Button className="h-14 flex-1 kiosk-touch-target" onClick={() => setCurrentStep(s => s + 1)}>
              {t.service.next}
            </Button>
          ) : (
            <Button className="h-14 flex-1 kiosk-touch-target" onClick={handleSubmit}>
              {t.service.submit}
            </Button>
          )}
        </div>
      </main>
    </div>
  );
};

export default ServiceRequests;
