import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Globe, LogOut, Home, Eye, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Language, languageNames } from '@/i18n/translations';
import { TricolorStripe, AnimatedAshokaChakra } from './GovtBranding';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const KioskHeader = () => {
  const { language, setLanguage, t } = useLanguage();
  const { isAuthenticated, citizen, logout } = useAuth();
  const { elderMode, toggleElderMode } = useAccessibility();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <TricolorStripe />
      {/* Navy government bar */}
      <div className="govt-header">
        <div className="text-center text-xs py-1 opacity-80">
          {t.welcome.govtTag}
        </div>
        <div className="flex items-center justify-between px-4 md:px-6 py-2">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => isAuthenticated ? navigate('/dashboard') : navigate('/')}>
            <AnimatedAshokaChakra size={44} />
            <div>
              <h1 className="text-base font-bold leading-tight text-white">{t.welcome.title}</h1>
              <p className="text-xs opacity-70 hidden sm:block text-white/70">{t.welcome.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && citizen && (
              <Badge variant="secondary" className="hidden sm:flex items-center gap-1 text-sm bg-white/10 text-white border-white/20">
                <User className="h-3 w-3" />
                {citizen.name}
              </Badge>
            )}

            <Button
              variant="ghost"
              size="sm"
              className={`text-white hover:bg-white/10 kiosk-touch-target ${elderMode ? 'bg-white/20' : ''}`}
              onClick={toggleElderMode}
              title={t.accessibility.elderMode}
            >
              <Eye className="h-5 w-5" />
            </Button>

            {isAuthenticated && (
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10 kiosk-touch-target"
                onClick={() => navigate('/dashboard')}
                title={t.common.home}
              >
                <Home className="h-5 w-5" />
              </Button>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 kiosk-touch-target">
                  <Globe className="h-5 w-5 mr-1" />
                  <span className="hidden sm:inline">{languageNames[language]}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="max-h-80 overflow-auto">
                {(Object.keys(languageNames) as Language[]).map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`kiosk-touch-target text-base ${lang === language ? 'bg-accent text-accent-foreground' : ''}`}
                  >
                    {languageNames[lang]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {isAuthenticated && (
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-destructive/80 kiosk-touch-target"
                onClick={handleLogout}
                title={t.auth.logout}
              >
                <LogOut className="h-5 w-5 mr-1" />
                <span className="hidden sm:inline">{t.auth.logout}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default KioskHeader;
