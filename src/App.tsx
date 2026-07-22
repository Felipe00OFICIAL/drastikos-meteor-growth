import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";
import PageTracker from "./components/PageTracker";

// Lazy load das rotas secundárias para reduzir o bundle inicial
const About = lazy(() => import("./pages/About"));




const NotFound = lazy(() => import("./pages/NotFound"));
const Medicos = lazy(() => import("./pages/Medicos"));
const MedicosBlog = lazy(() => import("./pages/MedicosBlog"));
const MedicosBlogPost = lazy(() => import("./pages/MedicosBlogPost"));
const Advogados = lazy(() => import("./pages/Advogados"));
const AdvogadosBlog = lazy(() => import("./pages/AdvogadosBlog"));
const AdvogadosBlogPost = lazy(() => import("./pages/AdvogadosBlogPost"));
const Dentistas = lazy(() => import("./pages/Dentistas"));
const Nutricionistas = lazy(() => import("./pages/Nutricionistas"));
const NutricionistasBlog = lazy(() => import("./pages/NutricionistasBlog"));
const NutricionistasBlogPost = lazy(() => import("./pages/NutricionistasBlogPost"));
const Estetica = lazy(() => import("./pages/Estetica"));
const EsteticaBlog = lazy(() => import("./pages/EsteticaBlog"));
const EsteticaBlogPost = lazy(() => import("./pages/EsteticaBlogPost"));

const Mei = lazy(() => import("./pages/Mei"));
const Privacidade = lazy(() => import("./pages/Privacidade"));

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
            <Route path="/medico" element={<Medicos />} />
            <Route path="/medico/:anchor" element={<Medicos />} />
            <Route path="/medicos" element={<Medicos />} />
            <Route path="/medicos/blog" element={<MedicosBlog />} />
            <Route path="/medicos/blog/:slug" element={<MedicosBlogPost />} />
            <Route path="/medicos/:anchor" element={<Medicos />} />
            <Route path="/advogados" element={<Advogados />} />
            <Route path="/advogados/blog" element={<AdvogadosBlog />} />
            <Route path="/advogados/blog/:slug" element={<AdvogadosBlogPost />} />
            <Route path="/advogados/:anchor" element={<Advogados />} />
            <Route path="/dentistas" element={<Dentistas />} />
            <Route path="/dentistas/:anchor" element={<Dentistas />} />
            <Route path="/nutricionistas" element={<Nutricionistas />} />
            <Route path="/nutricionistas/blog" element={<NutricionistasBlog />} />
            <Route path="/nutricionistas/blog/:slug" element={<NutricionistasBlogPost />} />
            <Route path="/nutricionistas/:anchor" element={<Nutricionistas />} />
            <Route path="/estetica" element={<Estetica />} />
            <Route path="/estetica/blog" element={<EsteticaBlog />} />
            <Route path="/estetica/blog/:slug" element={<EsteticaBlogPost />} />
            <Route path="/estetica/:anchor" element={<Estetica />} />
            <Route path="/mei" element={<Mei />} />
            <Route path="/mei/:anchor" element={<Mei />} />
            
            
            <Route path="/privacidade" element={<Privacidade />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <WhatsAppButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>;


export default App;
