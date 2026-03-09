import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, Download, Printer } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';

const mockDocuments = [
  { id: 1, name: 'Electricity Bill Receipt - Feb 2026', type: 'Receipt', date: '2026-02-15' },
  { id: 2, name: 'Gas Connection Certificate', type: 'Certificate', date: '2025-06-10' },
  { id: 3, name: 'Water Bill Receipt - Feb 2026', type: 'Receipt', date: '2026-02-01' },
  { id: 4, name: 'Electricity Bill Receipt - Jan 2026', type: 'Receipt', date: '2026-01-15' },
  { id: 5, name: 'Service Request Summary - SR-2026-001', type: 'Summary', date: '2026-02-18' },
  { id: 6, name: 'Property Tax Receipt - Sep 2025', type: 'Receipt', date: '2025-09-15' },
  { id: 7, name: 'Birth Certificate - Arjun Kumar', type: 'Certificate', date: '2026-02-10' },
  { id: 8, name: 'Trade License - Kumar General Store', type: 'License', date: '2025-04-01' },
];

const DocumentsPage = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);
  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <main className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>
        <h2 className="text-2xl font-bold mb-6">{t.dashboard.documents}</h2>
        <div className="space-y-3">
          {mockDocuments.map(doc => (
            <Card key={doc.id} className="kiosk-card-hover">
              <CardContent className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-primary" />
                  <div>
                    <p className="font-medium">{doc.name}</p>
                    <p className="text-sm text-muted-foreground">{doc.type} • {doc.date}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="kiosk-touch-target">
                    <Download className="h-4 w-4 mr-1" /> {t.bill.download}
                  </Button>
                  <Button variant="outline" size="sm" className="kiosk-touch-target" onClick={() => window.print()}>
                    <Printer className="h-4 w-4 mr-1" /> {t.bill.print}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DocumentsPage;
