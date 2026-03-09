import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import LanguageSelect from "./pages/LanguageSelect";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import BillPage from "./pages/BillPage";
import ServiceRequests from "./pages/ServiceRequests";
import GrievancePage from "./pages/GrievancePage";
import TrackingPage from "./pages/TrackingPage";
import DocumentsPage from "./pages/DocumentsPage";
import CertificatesPage from "./pages/CertificatesPage";
import TradeLicensePage from "./pages/TradeLicensePage";
import PensionPage from "./pages/PensionPage";
import TransportPassPage from "./pages/TransportPassPage";
import PropertyTaxPage from "./pages/PropertyTaxPage";
import VoiceNavButton from "./components/kiosk/VoiceNavButton";
import AIChatbot from "./components/kiosk/AIChatbot";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <AccessibilityProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<LanguageSelect />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/bill/:utility" element={<BillPage />} />
                <Route path="/services" element={<ServiceRequests />} />
                <Route path="/grievance" element={<GrievancePage />} />
                <Route path="/tracking" element={<TrackingPage />} />
                <Route path="/documents" element={<DocumentsPage />} />
                <Route path="/certificates" element={<CertificatesPage />} />
                <Route path="/trade-license" element={<TradeLicensePage />} />
                <Route path="/pension" element={<PensionPage />} />
                <Route path="/transport-pass" element={<TransportPassPage />} />
                <Route path="/property-tax" element={<PropertyTaxPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <VoiceNavButton />
              <AIChatbot />
            </BrowserRouter>
          </TooltipProvider>
        </AccessibilityProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
