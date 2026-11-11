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
            {/* Páginas de especialidade desativadas: redirecionam para a inicial */}
            {["/medico", "/medicos", "/advogados", "/dentistas", "/nutricionistas", "/estetica", "/mei"].flatMap((base) => [
              <Route key={base} path={base} element={<Navigate to="/" replace />} />,
              <Route key={`${base}/*`} path={`${base}/*`} element={<Navigate to="/" replace />} />,
            ])}
            
            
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
