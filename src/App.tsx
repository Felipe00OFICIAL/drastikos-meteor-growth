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
const Services = lazy(() => import("./pages/Services"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Medicos = lazy(() => import("./pages/Medicos"));
const Advogados = lazy(() => import("./pages/Advogados"));
const Dentistas = lazy(() => import("./pages/Dentistas"));
const Nutricionistas = lazy(() => import("./pages/Nutricionistas"));
const Estetica = lazy(() => import("./pages/Estetica"));
const Arquitetos = lazy(() => import("./pages/Arquitetos"));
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
            <Route path="/medicos/:anchor" element={<Medicos />} />
            <Route path="/advogados" element={<Advogados />} />
            <Route path="/advogados/:anchor" element={<Advogados />} />
            <Route path="/dentistas" element={<Dentistas />} />
            <Route path="/dentistas/:anchor" element={<Dentistas />} />
            <Route path="/nutricionistas" element={<Nutricionistas />} />
            <Route path="/nutricionistas/:anchor" element={<Nutricionistas />} />
            <Route path="/estetica" element={<Estetica />} />
            <Route path="/estetica/:anchor" element={<Estetica />} />
            <Route path="/arquitetos" element={<Arquitetos />} />
            <Route path="/arquitetos/:anchor" element={<Arquitetos />} />
            <Route path="/mei" element={<Mei />} />
            <Route path="/mei/:anchor" element={<Mei />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/precos" element={<Pricing />} />
            <Route path="/contato" element={<Contact />} />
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
