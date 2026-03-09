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
import { ArrowLeft, Upload, ScrollText, Download, Clock, FileCheck, CheckCircle2, Loader2, FileText } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import SuccessReceipt from '@/components/kiosk/SuccessReceipt';
import { useFileUpload } from '@/hooks/useFileUpload';
import { saveApplication, getApplications } from '@/lib/backend';
import { mockCertificateApplications } from '@/data/mockData';

const CertificatesPage = () => {
  const { t } = useLanguage();
  const { isAuthenticated, citizen } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [certType, setCertType] = useState('');
  const [fullName, setFullName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [place, setPlace] = useState('');
  const [phone, setPhone] = useState('');
  const [appId, setAppId] = useState('');
  const { uploading, uploadedFiles, triggerUpload } = useFileUpload();

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);
  if (!isAuthenticated) return null;

  const handleSubmit = async () => {
    if (!certType || !fullName) return;
    setSubmitting(true);
    const id = `CERT-${Date.now().toString(36).toUpperCase()}`;
    setAppId(id);
    await saveApplication({
      applicationId: id,
      citizenId: citizen?.id || '',
      citizenName: citizen?.name || fullName,
      citizenPhone: phone,
      department: 'Birth & Death Registration',
      serviceType: certType === 'birth' ? 'Birth Certificate' : 'Death Certificate',
      formData: { certType, fullName, eventDate, place, phone },
      documents: uploadedFiles,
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
            department="Birth & Death Registration Department"
            departmentHindi="जन्म एवं मृत्यु पंजीकरण विभाग"
            serviceType={certType === 'birth' ? 'Birth Certificate' : 'Death Certificate'}
            citizenName={citizen?.name || fullName}
            uploadedFiles={uploadedFiles}
            formDetails={[
              { label: 'Certificate Type', value: certType === 'birth' ? 'Birth Certificate' : 'Death Certificate' },
              { label: 'Full Name', value: fullName },
              { label: `Date of ${certType === 'death' ? 'Death' : 'Birth'}`, value: eventDate || 'N/A' },
              { label: 'Place', value: place || 'N/A' },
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
          <ScrollText className="h-7 w-7 text-violet-500" />
          <h2 className="text-2xl font-bold">{t.departments.birthDeath}</h2>
        </div>

        <Tabs defaultValue="apply">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="apply" className="kiosk-touch-target">{t.departments.applyNow}</TabsTrigger>
            <TabsTrigger value="track" className="kiosk-touch-target">{t.departments.trackApplication}</TabsTrigger>
          </TabsList>

          <TabsContent value="apply">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <Label className="text-base">{t.departments.certificateType}</Label>
                  <Select value={certType} onValueChange={setCertType}>
                    <SelectTrigger className="h-12 mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="birth">{t.departments.birthCertificate}</SelectItem>
                      <SelectItem value="death">{t.departments.deathCertificate}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>{t.service.fullName}</Label><Input className="h-12 mt-1" value={fullName} onChange={e => setFullName(e.target.value)} /></div>
                <div><Label>Date of {certType === 'death' ? 'Death' : 'Birth'}</Label><Input className="h-12 mt-1" type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} /></div>
                <div><Label>Place</Label><Input className="h-12 mt-1" placeholder="Hospital / Location" value={place} onChange={e => setPlace(e.target.value)} /></div>
                <div><Label>{t.service.phone}</Label><Input className="h-12 mt-1" inputMode="numeric" value={phone} onChange={e => setPhone(e.target.value)} /></div>
                
                <Button variant="outline" className="w-full h-14 kiosk-touch-target" onClick={() => triggerUpload('certificates')} disabled={uploading}>
                  {uploading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Upload className="mr-2 h-5 w-5" />}
                  {uploading ? 'Uploading...' : t.service.uploadDoc}
                </Button>
                {uploadedFiles.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {uploadedFiles.map((_, i) => (
                      <Badge key={i} variant="secondary"><FileText className="mr-1 h-3 w-3" /> Document {i + 1}</Badge>
                    ))}
                  </div>
                )}

                <Button className="w-full h-14 text-lg kiosk-touch-target" onClick={handleSubmit} disabled={!certType || !fullName || submitting}>
                  {submitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                  {submitting ? 'Submitting...' : t.service.submit}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="track">
            <div className="space-y-3">
              {mockCertificateApplications.map(app => (
                <Card key={app.id} className="kiosk-card-hover">
                  <CardContent className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-3">
                      <FileCheck className="h-6 w-6 text-violet-500" />
                      <div>
                        <p className="font-medium">{app.type}</p>
                        <p className="text-xs text-muted-foreground">{app.id} • {app.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={app.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}>
                        {app.status === 'approved' ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <Clock className="mr-1 h-3 w-3" />}
                        {app.status}
                      </Badge>
                      {app.status === 'approved' && (
                        <Button size="sm" variant="outline" className="kiosk-touch-target">
                          <Download className="h-4 w-4 mr-1" /> {t.departments.downloadCertificate}
                        </Button>
                      )}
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

export default CertificatesPage;
