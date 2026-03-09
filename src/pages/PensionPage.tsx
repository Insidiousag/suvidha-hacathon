import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Heart, CheckCircle2, IndianRupee, Calendar } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import { mockPensionRecords } from '@/data/mockData';

const PensionPage = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);
  if (!isAuthenticated) return null;

  const pension = mockPensionRecords[0];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <main className="flex-1 p-4 md:p-6 max-w-4xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>
        <div className="flex items-center gap-2 mb-6">
          <Heart className="h-7 w-7 text-rose-500" />
          <h2 className="text-2xl font-bold">{t.departments.pension}</h2>
        </div>

        <Card className="border-2 mb-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{pension.name}</CardTitle>
              <Badge className="bg-emerald-100 text-emerald-700"><CheckCircle2 className="mr-1 h-3 w-3" /> {pension.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-muted-foreground">{t.departments.pensionId}:</span> <strong>{pension.id}</strong></div>
              <div><span className="text-muted-foreground">{t.departments.pensionType}:</span> <strong>{t.departments.oldAge}</strong></div>
              <div className="flex items-center gap-1"><IndianRupee className="h-4 w-4 text-muted-foreground" /><span className="text-muted-foreground">Monthly Amount:</span> <strong>₹{pension.monthlyAmount}</strong></div>
              <div><span className="text-muted-foreground">Bank Account:</span> <strong>{pension.bankAccount}</strong></div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-emerald-500" />
                <div><p className="text-muted-foreground text-xs">Last Credited</p><p className="font-semibold">{pension.lastCredited}</p></div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-sky-500" />
                <div><p className="text-muted-foreground text-xs">Next Due</p><p className="font-semibold">{pension.nextDue}</p></div>
              </div>
            </div>

            <Separator />

            <div className="bg-emerald-50 rounded-lg p-4 text-center">
              <p className="text-sm text-muted-foreground">Last 6 months credited</p>
              <p className="text-2xl font-bold text-emerald-600">₹{pension.monthlyAmount * 6}</p>
            </div>
          </CardContent>
        </Card>

        <Button variant="outline" className="w-full h-14 kiosk-touch-target" onClick={() => navigate('/tracking')}>
          {t.departments.checkEligibility}
        </Button>
      </main>
    </div>
  );
};

export default PensionPage;
