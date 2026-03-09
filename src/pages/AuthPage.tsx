import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Fingerprint, Smartphone, Hash, Loader2, CheckCircle2 } from 'lucide-react';
import KioskHeader from '@/components/kiosk/KioskHeader';

const AuthPage = () => {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [authMethod, setAuthMethod] = useState('aadhaar');
  const [inputValue, setInputValue] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleSendOtp = () => {
    if (!inputValue) return;
    setOtpSent(true);
  };

  const handleVerify = async () => {
    if (otp.length < 6) return;
    setLoading(true);
    await login(authMethod, inputValue);
    setVerified(true);
    setTimeout(() => navigate('/dashboard'), 1200);
  };

  const resetForm = () => {
    setInputValue('');
    setOtpSent(false);
    setOtp('');
    setLoading(false);
    setVerified(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <KioskHeader />
      <div className="flex flex-1 items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <Card className="shadow-xl border-2">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">{t.auth.title}</CardTitle>
              <CardDescription className="text-base">{t.auth.subtitle}</CardDescription>
            </CardHeader>

            <CardContent>
              <AnimatePresence mode="wait">
                {verified ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4 py-8"
                  >
                    <CheckCircle2 className="h-16 w-16 text-secondary" />
                    <p className="text-xl font-semibold">{t.common.success}!</p>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Tabs value={authMethod} onValueChange={(v) => { setAuthMethod(v); resetForm(); }}>
                      <TabsList className="grid w-full grid-cols-3 mb-6">
                        <TabsTrigger value="aadhaar" className="kiosk-touch-target text-sm">
                          <Fingerprint className="mr-1 h-4 w-4" />
                          {t.auth.aadhaarTab}
                        </TabsTrigger>
                        <TabsTrigger value="mobile" className="kiosk-touch-target text-sm">
                          <Smartphone className="mr-1 h-4 w-4" />
                          {t.auth.mobileTab}
                        </TabsTrigger>
                        <TabsTrigger value="account" className="kiosk-touch-target text-sm">
                          <Hash className="mr-1 h-4 w-4" />
                          {t.auth.accountTab}
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="aadhaar">
                        <Input
                          className="h-14 text-lg text-center tracking-widest"
                          placeholder={t.auth.aadhaarPlaceholder}
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value.replace(/\D/g, '').slice(0, 12))}
                          maxLength={12}
                          inputMode="numeric"
                        />
                      </TabsContent>
                      <TabsContent value="mobile">
                        <Input
                          className="h-14 text-lg text-center tracking-widest"
                          placeholder={t.auth.mobilePlaceholder}
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          maxLength={10}
                          inputMode="numeric"
                        />
                      </TabsContent>
                      <TabsContent value="account">
                        <Input
                          className="h-14 text-lg text-center tracking-widest"
                          placeholder={t.auth.accountPlaceholder}
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value.slice(0, 20))}
                          maxLength={20}
                        />
                      </TabsContent>
                    </Tabs>

                    {!otpSent ? (
                      <Button
                        className="mt-6 h-14 w-full text-lg kiosk-touch-target"
                        onClick={handleSendOtp}
                        disabled={!inputValue}
                      >
                        {t.auth.sendOtp}
                      </Button>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-6 space-y-4"
                      >
                        <p className="text-center text-sm text-muted-foreground">{t.auth.enterOtp}</p>
                        <div className="flex justify-center">
                          <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                            <InputOTPGroup>
                              {[0, 1, 2, 3, 4, 5].map(i => (
                                <InputOTPSlot key={i} index={i} className="h-14 w-12 text-xl" />
                              ))}
                            </InputOTPGroup>
                          </InputOTP>
                        </div>
                        <Button
                          className="h-14 w-full text-lg kiosk-touch-target"
                          onClick={handleVerify}
                          disabled={otp.length < 6 || loading}
                        >
                          {loading ? (
                            <>
                              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                              {t.auth.verifying}
                            </>
                          ) : (
                            t.auth.verifyOtp
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          className="w-full kiosk-touch-target"
                          onClick={() => { setOtp(''); }}
                        >
                          {t.auth.resendOtp}
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;
