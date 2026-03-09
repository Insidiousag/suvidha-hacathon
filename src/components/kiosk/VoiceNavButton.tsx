import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';

const VoiceNavButton = () => {
  const { speakText, stopSpeaking, isSpeaking } = useAccessibility();
  const { t, voiceCode } = useLanguage();

  const handleClick = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const mainContent = document.querySelector('main');
    if (mainContent) {
      const text = mainContent.innerText.slice(0, 2000);
      speakText(text, voiceCode);
    }
  };

  return (
    <Button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full shadow-2xl kiosk-touch-target bg-secondary hover:bg-secondary/90"
      variant={isSpeaking ? 'destructive' : 'default'}
      size="icon"
      aria-label={isSpeaking ? t.voice.stop : t.voice.readPage}
      title={isSpeaking ? t.voice.stop : t.voice.readPage}
    >
      {isSpeaking ? <VolumeX className="h-7 w-7" /> : <Volume2 className="h-7 w-7" />}
    </Button>
  );
};

export default VoiceNavButton;
