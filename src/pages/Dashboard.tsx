import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { Zap, Flame, Droplets, CreditCard, PlusCircle, MessageSquareWarning, Search, FileText, AlertTriangle, Info, CheckCircle2, Bell, ScrollText, Briefcase, Heart, Bus, Building2 } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';
import { mockBills, mockNotifications, mockComplaints } from '@/data/mockData';
import { useEffect } from 'react';

const Dashboard = () => {
  const { t } = useLanguage();
  const { isAuthenticated, citizen } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate('/auth');
  }, [isAuthenticated, navigate]);

  const utilityCards = [
    {
      key: 'electricity' as const,
      icon: Zap,
      label: t.dashboard.electricity,
      colorClass: 'bg-amber-500/10 text-amber-600 border-amber-200',
      iconColor: 'text-amber-500',
      bill: mockBills.electricity,
      complaints: mockComplaints.filter(c => c.utility === 'electricity').length,
    },
    {
      key: 'gas' as const,
      icon: Flame,
      label: t.dashboard.gas,
      colorClass: 'bg-orange-500/10 text-orange-600 border-orange-200',
      iconColor: 'text-orange-500',
      bill: mockBills.gas,
      complaints: mockComplaints.filter(c => c.utility === 'gas').length,
    },
    {
      key: 'municipal' as const,
      icon: Droplets,
      label: t.dashboard.municipal,
      colorClass: 'bg-sky-500/10 text-sky-600 border-sky-200',
      iconColor: 'text-sky-500',
      bill: mockBills.municipal,
      complaints: mockComplaints.filter(c => c.utility === 'municipal').length,
    },
  ];

  const quickActions = [
    { icon: CreditCard, label: t.dashboard.payBill, path: '/bill/electricity' },
    { icon: PlusCircle, label: t.dashboard.newConnection, path: '/services' },
    { icon: MessageSquareWarning, label: t.dashboard.fileComplaint, path: '/grievance' },
    { icon: Search, label: t.dashboard.trackStatus, path: '/tracking' },
    { icon: FileText, label: t.dashboard.documents, path: '/documents' },
  ];

  const departmentServices = [
    { icon: ScrollText, label: t.departments.birthDeath, desc: t.departments.birthDeathDesc, path: '/certificates', color: 'text-violet-500' },
    { icon: Briefcase, label: t.departments.tradeLicense, desc: t.departments.tradeLicenseDesc, path: '/trade-license', color: 'text-teal-500' },
    { icon: Heart, label: t.departments.pension, desc: t.departments.pensionDesc, path: '/pension', color: 'text-rose-500' },
    { icon: Bus, label: t.departments.transportPass, desc: t.departments.transportPassDesc, path: '/transport-pass', color: 'text-indigo-500' },
    { icon: Building2, label: t.departments.propertyTax, desc: t.departments.propertyTaxDesc, path: '/property-tax', color: 'text-emerald-600' },
  ];

  const notifIcon = (type: string) => {
    if (type === 'warning') return <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />;
    if (type === 'info') return <Info className="h-4 w-4 text-sky-500 shrink-0" />;
    return <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />;
  };

  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />

      <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
          <h2 className="text-2xl font-bold">{t.dashboard.welcome}, {citizen?.name}</h2>
          <p className="text-muted-foreground">{t.dashboard.title}</p>
        </motion.div>

        {/* Notifications Banner — Multilingual */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-xl border bg-card p-4 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-3">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">{t.dashboard.notifications}</h3>
          </div>
          <div className="space-y-2">
            {mockNotifications.map(n => (
              <div key={n.id} className="flex items-start gap-2 text-sm">
                {notifIcon(n.type)}
                <span>{t.notifications[n.messageKey]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Utility Cards */}
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          {utilityCards.map((u, i) => (
            <motion.div
              key={u.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className={`kiosk-card-hover border-2 ${u.colorClass}`}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <u.icon className={`h-6 w-6 ${u.iconColor}`} />
                      <CardTitle className="text-lg">{u.label}</CardTitle>
                    </div>
                    {u.bill.status === 'unpaid' && (
                      <Badge variant="destructive" className="text-xs">Unpaid</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t.dashboard.lastBill}</span>
                    <span className="font-semibold">₹{u.bill.lastBillAmount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t.dashboard.dueDate}</span>
                    <span>{u.bill.dueDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t.dashboard.pendingComplaints}</span>
                    <span>{u.complaints}</span>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      className="flex-1 kiosk-touch-target"
                      onClick={() => navigate(`/bill/${u.key}`)}
                    >
                      {t.dashboard.payNow}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 kiosk-touch-target"
                      onClick={() => navigate(`/bill/${u.key}`)}
                    >
                      {t.dashboard.viewDetails}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h3 className="mb-3 text-lg font-semibold">{t.dashboard.quickActions}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {quickActions.map((action) => (
              <Button
                key={action.label}
                variant="outline"
                className="flex h-24 flex-col items-center gap-2 kiosk-touch-target kiosk-card-hover"
                onClick={() => navigate(action.path)}
              >
                <action.icon className="h-7 w-7 text-primary" />
                <span className="text-sm font-medium text-center leading-tight">{action.label}</span>
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Department Services */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="mb-3 text-lg font-semibold">{t.dashboard.departments}</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {departmentServices.map((dept) => (
              <Card
                key={dept.path}
                className="kiosk-card-hover cursor-pointer border-2 hover:border-primary/30"
                onClick={() => navigate(dept.path)}
              >
                <CardContent className="flex items-start gap-3 py-4">
                  <dept.icon className={`h-8 w-8 ${dept.color} shrink-0 mt-0.5`} />
                  <div>
                    <p className="font-semibold">{dept.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{dept.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
