import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Upload, Zap, Flame, Droplets, Loader2, FileText } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import SuccessReceipt from '@/components/kiosk/SuccessReceipt';
import { useFileUpload } from '@/hooks/useFileUpload';
import { saveGrievance } from '@/lib/backend';

const GrievancePage = () => {
  const { t } = useLanguage();
  const { isAuthenticated, citizen } = useAuth();
  const navigate = useNavigate();

  const [utility, setUtility] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [complaintId, setComplaintId] = useState('');
  const { uploading, uploadedFiles, triggerUpload } = useFileUpload();

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);

  const priorityMap: Record<string, string> = {
    billing_dispute: 'medium', supply_issue: 'high', quality_complaint: 'medium', meter_issue: 'high', other: 'low',
  };

  const categoryLabels: Record<string, string> = {
    billing_dispute: t.grievance.billingDispute,
    supply_issue: t.grievance.supplyIssue,
    quality_complaint: t.grievance.qualityComplaint,
    meter_issue: t.grievance.meterIssue,
    other: t.grievance.other,
  };

  const utilityLabels: Record<string, string> = {
    electricity: t.dashboard.electricity,
    gas: t.dashboard.gas,
    municipal: t.dashboard.municipal,
  };

  const handleSubmit = async () => {
    if (!utility || !category || !description) return;
    setSubmitting(true);
    const id = `CMP-${Date.now().toString(36).toUpperCase()}`;
    setComplaintId(id);
    await saveGrievance({
      complaintId: id,
      citizenId: citizen?.id || '',
      citizenName: citizen?.name || '',
      utility,
      category,
      description,
      priority: priorityMap[category] || 'medium',
      documents: uploadedFiles,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  if (!isAuthenticated) return null;

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <KioskHeader />
        <main className="flex-1 flex items-center justify-center p-6">
          <SuccessReceipt
            applicationId={complaintId}
            department="Public Grievance Redressal Department"
            departmentHindi="जन शिकायत निवारण विभाग"
            serviceType="Grievance / Complaint"
            citizenName={citizen?.name || ''}
            uploadedFiles={uploadedFiles}
            formDetails={[
              { label: 'Utility', value: utilityLabels[utility] || utility },
              { label: 'Category', value: categoryLabels[category] || category },
              { label: 'Priority', value: (priorityMap[category] || 'medium').toUpperCase() },
              { label: 'Description', value: description.substring(0, 100) + (description.length > 100 ? '...' : '') },
              { label: 'Estimated Resolution', value: '5-7 business days' },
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
      <main className="flex-1 p-4 md:p-6 max-w-2xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>

        <h2 className="text-2xl font-bold mb-6">{t.grievance.title}</h2>

        <Card>
          <CardContent className="pt-6 space-y-5">
            <div>
              <Label className="text-base mb-2 block">Select Utility</Label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'electricity', icon: Zap, label: t.dashboard.electricity, color: 'text-amber-500' },
                  { id: 'gas', icon: Flame, label: t.dashboard.gas, color: 'text-orange-500' },
                  { id: 'municipal', icon: Droplets, label: t.dashboard.municipal, color: 'text-sky-500' },
                ].map(u => (
                  <Button key={u.id} variant={utility === u.id ? 'default' : 'outline'} className="h-16 flex-col gap-1 kiosk-touch-target" onClick={() => setUtility(u.id)}>
                    <u.icon className={`h-5 w-5 ${utility === u.id ? '' : u.color}`} />
                    <span className="text-xs">{u.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-base">{t.grievance.category}</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="billing_dispute">{t.grievance.billingDispute}</SelectItem>
                  <SelectItem value="supply_issue">{t.grievance.supplyIssue}</SelectItem>
                  <SelectItem value="quality_complaint">{t.grievance.qualityComplaint}</SelectItem>
                  <SelectItem value="meter_issue">{t.grievance.meterIssue}</SelectItem>
                  <SelectItem value="other">{t.grievance.other}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-base">{t.grievance.description}</Label>
              <Textarea className="mt-1 min-h-[120px] text-base" value={description} onChange={e => setDescription(e.target.value)} maxLength={1000} />
            </div>

            <Button variant="outline" className="w-full h-14 kiosk-touch-target" onClick={() => triggerUpload('grievances')} disabled={uploading}>
              {uploading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Upload className="mr-2 h-5 w-5" />}
              {uploading ? 'Uploading...' : t.grievance.uploadPhoto}
            </Button>
            {uploadedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {uploadedFiles.map((_, i) => (
                  <Badge key={i} variant="secondary"><FileText className="mr-1 h-3 w-3" /> Photo {i + 1}</Badge>
                ))}
              </div>
            )}

            <Button className="w-full h-14 text-lg kiosk-touch-target" onClick={handleSubmit} disabled={!utility || !category || !description || submitting}>
              {submitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
              {submitting ? 'Submitting...' : t.grievance.submit}
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default GrievancePage;
