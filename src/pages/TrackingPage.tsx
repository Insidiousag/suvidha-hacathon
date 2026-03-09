import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import KioskHeader from '@/components/kiosk/KioskHeader';
import { mockComplaints, mockServiceRequests, mockPaymentHistory, mockConsumptionData } from '@/data/mockData';

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-blue-100 text-blue-700',
  resolved: 'bg-emerald-100 text-emerald-700',
  success: 'bg-emerald-100 text-emerald-700',
};

const statusIcons: Record<string, React.ElementType> = {
  pending: Clock,
  in_progress: AlertCircle,
  resolved: CheckCircle2,
};

const TrackingPage = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (!isAuthenticated) navigate('/auth'); }, [isAuthenticated, navigate]);
  if (!isAuthenticated) return null;

  const combinedConsumption = mockConsumptionData.electricity.map((e, i) => ({
    month: e.month,
    electricity: e.units,
    gas: mockConsumptionData.gas[i].units,
    municipal: mockConsumptionData.municipal[i].units,
  }));

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <main className="flex-1 p-4 md:p-6 max-w-5xl mx-auto w-full">
        <Button variant="ghost" className="mb-4 kiosk-touch-target" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="mr-2 h-5 w-5" /> {t.common.back}
        </Button>

        <h2 className="text-2xl font-bold mb-6">{t.tracking.title}</h2>

        <Tabs defaultValue="requests">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="requests" className="kiosk-touch-target">{t.tracking.status}</TabsTrigger>
            <TabsTrigger value="payments" className="kiosk-touch-target">{t.tracking.paymentHistory}</TabsTrigger>
            <TabsTrigger value="consumption" className="kiosk-touch-target">{t.tracking.consumptionTrends}</TabsTrigger>
          </TabsList>

          <TabsContent value="requests">
            <Card>
              <CardHeader><CardTitle className="text-base">Complaints & Service Requests</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t.tracking.requestId}</TableHead>
                      <TableHead>{t.tracking.type}</TableHead>
                      <TableHead>{t.tracking.date}</TableHead>
                      <TableHead>{t.tracking.status}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[...mockComplaints, ...mockServiceRequests].map(item => {
                      const StatusIcon = statusIcons[item.status] || Clock;
                      return (
                        <TableRow key={item.id}>
                          <TableCell className="font-mono text-sm">{item.id}</TableCell>
                          <TableCell>{'category' in item ? item.category : item.type}</TableCell>
                          <TableCell>{item.date}</TableCell>
                          <TableCell>
                            <Badge className={statusColors[item.status]}>
                              <StatusIcon className="mr-1 h-3 w-3" />
                              {item.status === 'pending' ? t.tracking.pending : item.status === 'in_progress' ? t.tracking.inProgress : t.tracking.resolved}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments">
            <Card>
              <CardHeader><CardTitle className="text-base">{t.tracking.paymentHistory}</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>{t.tracking.date}</TableHead>
                      <TableHead>{t.tracking.type}</TableHead>
                      <TableHead>{t.tracking.amount}</TableHead>
                      <TableHead>{t.tracking.status}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockPaymentHistory.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-mono text-sm">{p.id}</TableCell>
                        <TableCell>{p.date}</TableCell>
                        <TableCell className="capitalize">{p.utility}</TableCell>
                        <TableCell>₹{p.amount}</TableCell>
                        <TableCell><Badge className={statusColors[p.status]}>{p.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="consumption">
            <Card>
              <CardHeader><CardTitle className="text-base">{t.tracking.consumptionTrends}</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={combinedConsumption}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="electricity" stroke="#f59e0b" strokeWidth={2} name={t.dashboard.electricity} />
                    <Line type="monotone" dataKey="gas" stroke="#f97316" strokeWidth={2} name={t.dashboard.gas} />
                    <Line type="monotone" dataKey="municipal" stroke="#0ea5e9" strokeWidth={2} name={t.dashboard.municipal} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default TrackingPage;
