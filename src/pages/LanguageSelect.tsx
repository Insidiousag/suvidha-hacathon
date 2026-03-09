import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Language, languageNames, languageScripts } from '@/i18n/translations';
import { motion } from 'framer-motion';
import { TricolorStripe, AshokaChakra } from '@/components/kiosk/GovtBranding';

const languages: Language[] = ['en', 'hi', 'ta', 'te', 'mr', 'as', 'gu', 'pa'];

const LanguageSelect = () => {
  const { setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    navigate('/auth');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <TricolorStripe />
      <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-[hsl(220,60%,18%)] to-[hsl(220,60%,12%)] p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center text-white"
        >
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/10 border-2 border-white/20">
            <AshokaChakra size={48} />
          </div>
          <h1 className="mb-2 text-3xl md:text-4xl font-extrabold tracking-tight">Smart City Civic Services</h1>
          <p className="text-lg opacity-80">Self-Service Kiosk • स्वयं-सेवा कियोस्क</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 text-center"
        >
          <h2 className="text-xl md:text-2xl font-semibold text-white">
            Select Your Language / अपनी भाषा चुनें
          </h2>
        </motion.div>

        <div className="grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
          {languages.map((lang, i) => (
            <motion.button
              key={lang}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.06 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelect(lang)}
              className="flex flex-col items-center gap-2 rounded-2xl bg-white/95 p-5 shadow-lg transition-shadow hover:shadow-xl kiosk-touch-target"
            >
              <span className="text-3xl font-bold" style={{ color: 'hsl(220 60% 18%)' }}>{languageScripts[lang]}</span>
              <span className="text-base font-semibold text-foreground">{languageNames[lang]}</span>
            </motion.button>
          ))}
        </div>

        <p className="mt-10 text-sm text-white/50">
          {t.welcome.govtTag}
        </p>
      </div>
      <TricolorStripe />
    </div>
  );
};

export default LanguageSelect;
