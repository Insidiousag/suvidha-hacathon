import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Upload, Briefcase, RefreshCw, Loader2, FileText } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import SuccessReceipt from '@/components/kiosk/SuccessReceipt';
import { useFileUpload } from '@/hooks/useFileUpload';
import { saveApplication } from '@/lib/backend';
import { mockTradeLicenses } from '@/data/mockData';

const TradeLicensePage = () => {
  const { t } = useLanguage();
  const { isAuthenticated, citizen } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [appId, setAppId] = useState('');
  const { uploading, uploadedFiles, triggerUpload } = useFileUpload();

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);
  if (!isAuthenticated) return null;

  const handleSubmit = async () => {
    if (!businessName) return;
    setSubmitting(true);
    const id = `TL-${Date.now().toString(36).toUpperCase()}`;
    setAppId(id);
    await saveApplication({
      applicationId: id,
      citizenId: citizen?.id || '',
      citizenName: citizen?.name || ownerName,
      citizenPhone: phone,
      department: 'Trade & Commerce Department',
      serviceType: 'Trade License - New Application',
      formData: { businessName, businessType, ownerName, address, phone },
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
            department="Trade & Commerce Department"
            departmentHindi="व्यापार एवं वाणिज्य विभाग"
            serviceType="Trade License - New Application"
            citizenName={citizen?.name || ownerName}
            uploadedFiles={uploadedFiles}
            formDetails={[
              { label: 'Business Name', value: businessName },
              { label: 'Business Type', value: businessType || 'N/A' },
              { label: 'Owner Name', value: ownerName || 'N/A' },
              { label: 'Address', value: address || 'N/A' },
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
          <Briefcase className="h-7 w-7 text-teal-500" />
          <h2 className="text-2xl font-bold">{t.departments.tradeLicense}</h2>
        </div>

        <Tabs defaultValue="apply">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="apply" className="kiosk-touch-target">{t.departments.applyNow}</TabsTrigger>
            <TabsTrigger value="existing" className="kiosk-touch-target">{t.departments.renewLicense}</TabsTrigger>
          </TabsList>

          <TabsContent value="apply">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div><Label>{t.departments.businessName}</Label><Input className="h-12 mt-1" value={businessName} onChange={e => setBusinessName(e.target.value)} /></div>
                <div><Label>{t.departments.businessType}</Label><Input className="h-12 mt-1" placeholder="Retail / Food / Services..." value={businessType} onChange={e => setBusinessType(e.target.value)} /></div>
                <div><Label>{t.departments.ownerName}</Label><Input className="h-12 mt-1" value={ownerName} onChange={e => setOwnerName(e.target.value)} /></div>
                <div><Label>{t.service.addressLine}</Label><Input className="h-12 mt-1" value={address} onChange={e => setAddress(e.target.value)} /></div>
                <div><Label>{t.service.phone}</Label><Input className="h-12 mt-1" inputMode="numeric" value={phone} onChange={e => setPhone(e.target.value)} /></div>
                
                <Button variant="outline" className="w-full h-14 kiosk-touch-target" onClick={() => triggerUpload('trade-license')} disabled={uploading}>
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

                <Button className="w-full h-14 text-lg kiosk-touch-target" onClick={handleSubmit} disabled={!businessName || submitting}>
                  {submitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                  {submitting ? 'Submitting...' : t.service.submit}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="existing">
            <div className="space-y-3">
              {mockTradeLicenses.map(lic => (
                <Card key={lic.id} className="kiosk-card-hover">
                  <CardContent className="flex items-center justify-between py-4">
                    <div>
                      <p className="font-semibold">{lic.businessName}</p>
                      <p className="text-xs text-muted-foreground">{t.departments.licenseNo}: {lic.id} • Expires: {lic.expiryDate}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-emerald-100 text-emerald-700">{lic.status}</Badge>
                      <Button size="sm" variant="outline" className="kiosk-touch-target">
                        <RefreshCw className="h-4 w-4 mr-1" /> {t.departments.renewLicense}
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

export default TradeLicensePage;
