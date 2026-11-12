import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";
import PageTracker from "./components/PageTracker";

// Lazy load das rotas secundárias para reduzir o bundle inicial
const About = lazy(() => import("./pages/About"));




const NotFound = lazy(() => import("./pages/NotFound"));

const Advogados = lazy(() => import("./pages/Advogados"));
const AdvogadosBlog = lazy(() => import("./pages/AdvogadosBlog"));
const AdvogadosBlogPost = lazy(() => import("./pages/AdvogadosBlogPost"));
const Privacidade = lazy(() => import("./pages/Privacidade"));

// Páginas comerciais de serviço (Etapa 5)
const MarketingJuridico = lazy(() => import("./pages/MarketingJuridico"));
const GoogleAdsAdvogados = lazy(() => import("./pages/GoogleAdsAdvogados"));
const SitesAdvogados = lazy(() => import("./pages/SitesAdvogados"));
const SeoAdvogados = lazy(() => import("./pages/SeoAdvogados"));
const BrandingJuridico = lazy(() => import("./pages/BrandingJuridico"));
const AutomacaoJuridica = lazy(() => import("./pages/AutomacaoJuridica"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen bg-background" aria-hidden="true" />
);

const App = () =>
<QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <PageTracker />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/sobre" element={<About />} />
            {/* Páginas de especialidade desativadas: redirecionam para a inicial */}
            {["/medico", "/medicos", "/dentistas", "/nutricionistas", "/estetica", "/mei"].flatMap((base) => [
              <Route key={base} path={base} element={<Navigate to="/" replace />} />,
              <Route key={`${base}/*`} path={`${base}/*`} element={<Navigate to="/" replace />} />,
            ])}
            
            
            <Route path="/advogados" element={<Advogados />} />
            <Route path="/advogados/blog" element={<AdvogadosBlog />} />
            <Route path="/advogados/blog/:slug" element={<AdvogadosBlogPost />} />
            <Route path="/advogados/:anchor" element={<Advogados />} />
            <Route path="/privacidade" element={<Privacidade />} />

            {/* Páginas comerciais de serviço */}
            <Route path="/marketing-juridico" element={<MarketingJuridico />} />
            <Route path="/google-ads-para-advogados" element={<GoogleAdsAdvogados />} />
            <Route path="/sites-para-advogados" element={<SitesAdvogados />} />
            <Route path="/seo-para-advogados" element={<SeoAdvogados />} />
            <Route path="/branding-juridico" element={<BrandingJuridico />} />
            <Route path="/automacao-juridica" element={<AutomacaoJuridica />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <WhatsAppButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>;


export default App;
