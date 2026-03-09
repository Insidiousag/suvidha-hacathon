import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

interface AccessibilityContextType {
  elderMode: boolean;
  toggleElderMode: () => void;
  speakText: (text: string, langCode?: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [elderMode, setElderMode] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const toggleElderMode = useCallback(() => {
    setElderMode(prev => !prev);
  }, []);

  useEffect(() => {
    if (elderMode) {
      document.documentElement.classList.add('elder-mode');
    } else {
      document.documentElement.classList.remove('elder-mode');
    }
  }, [elderMode]);

  const speakText = useCallback((text: string, langCode: string = 'en-IN') => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = langCode;
    
    // Pick a voice matching the language code
    const voices = window.speechSynthesis.getVoices();
    const langPrefix = langCode.split('-')[0];
    const matchingVoice = voices.find(v => v.lang === langCode) || 
                          voices.find(v => v.lang.startsWith(langPrefix));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return (
    <AccessibilityContext.Provider value={{ elderMode, toggleElderMode, speakText, stopSpeaking, isSpeaking }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return context;
};
