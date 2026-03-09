import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { CheckCircle2, Printer, Download, Home, ShieldCheck, FileText } from 'lucide-react';
import { TricolorStripe, AshokaEmblem } from './GovtBranding';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';

interface SuccessReceiptProps {
  applicationId: string;
  department: string;
  departmentHindi?: string;
  serviceType: string;
  citizenName: string;
  formDetails: { label: string; value: string }[];
  uploadedFiles?: string[];
  timestamp?: Date;
}

const SuccessReceipt = ({
  applicationId,
  department,
  departmentHindi,
  serviceType,
  citizenName,
  formDetails,
  uploadedFiles = [],
  timestamp = new Date(),
}: SuccessReceiptProps) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
      <Card className="border-2 overflow-hidden max-w-lg mx-auto">
        <TricolorStripe />
        <div className="bg-[hsl(220,60%,18%)] text-white text-center py-3 px-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <AshokaEmblem size={32} />
            <div>
              <span className="font-bold text-sm block">{t.receipt?.govtOfIndia || 'Government of India'}</span>
              <span className="text-xs opacity-70">{t.welcome.govtTag}</span>
            </div>
          </div>
          <p className="text-xs font-semibold mt-1">{department}</p>
          {departmentHindi && <p className="text-xs opacity-70">{departmentHindi}</p>}
        </div>

        <CardContent className="py-6">
          <div className="text-center mb-4">
            <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto mb-2" />
            <h2 className="text-xl font-bold text-emerald-600">{t.service?.submitted || 'Application Submitted Successfully'}</h2>
            <Badge className="mt-2 bg-emerald-100 text-emerald-700 text-sm px-3 py-1">
              <ShieldCheck className="mr-1 h-3 w-3" /> Digitally Verified
            </Badge>
          </div>

          <Separator className="my-3" />

          {/* Application Details */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between bg-muted/50 p-2 rounded">
              <span className="text-muted-foreground font-medium">{t.departments?.applicationId || 'Application ID'}</span>
              <span className="font-mono font-bold text-primary">{applicationId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Service Type</span>
              <span className="font-semibold">{serviceType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Department</span>
              <span className="font-semibold">{department}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Applicant Name</span>
              <span className="font-semibold">{citizenName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date & Time</span>
              <span>{timestamp.toLocaleString('en-IN')}</span>
            </div>

            <Separator className="my-2" />

            {/* All form details */}
            <p className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Application Details</p>
            {formDetails.map((detail, i) => (
              <div key={i} className="flex justify-between py-0.5">
                <span className="text-muted-foreground">{detail.label}</span>
                <span className="font-medium text-right max-w-[60%]">{detail.value}</span>
              </div>
            ))}

            {uploadedFiles.length > 0 && (
              <>
                <Separator className="my-2" />
                <p className="font-semibold text-xs text-muted-foreground uppercase tracking-wider">Uploaded Documents</p>
                {uploadedFiles.map((file, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <FileText className="h-3 w-3 text-primary" />
                    <span className="truncate">Document {i + 1}</span>
                  </div>
                ))}
              </>
            )}
          </div>

          <Separator className="my-3" />

          <div className="text-center text-xs text-muted-foreground space-y-1">
            <p className="flex items-center justify-center gap-1">
              <ShieldCheck className="h-3 w-3 text-emerald-500" />
              This is a computer-generated receipt. No signature required.
            </p>
            <p>Expected processing time: 5-7 business days</p>
            <p>For queries, quote Application ID: <strong>{applicationId}</strong></p>
          </div>

          <div className="mt-4 flex gap-3 justify-center">
            <Button variant="outline" className="kiosk-touch-target" onClick={() => window.print()}>
              <Printer className="mr-2 h-4 w-4" /> Print
            </Button>
            <Button variant="outline" className="kiosk-touch-target">
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          </div>
          <Button className="mt-3 w-full kiosk-touch-target" onClick={() => navigate('/dashboard')}>
            <Home className="mr-2 h-4 w-4" /> {t.common.home}
          </Button>
        </CardContent>
        <TricolorStripe />
      </Card>
    </motion.div>
  );
};

export default SuccessReceipt;
