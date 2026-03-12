
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Medicos from "./pages/Medicos";
import Advogados from "./pages/Advogados";
import Dentistas from "./pages/Dentistas";
import Nutricionistas from "./pages/Nutricionistas";
import Estetica from "./pages/Estetica";
import Mei from "./pages/Mei";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () =>
<QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} className="px-0 py-0 my-px" />
          <Route path="/sobre" element={<About />} />
          <Route path="/medicos" element={<Medicos />} />
          <Route path="/advogados" element={<Advogados />} />
          <Route path="/dentistas" element={<Dentistas />} />
          <Route path="/nutricionistas" element={<Nutricionistas />} />
          <Route path="/estetica" element={<Estetica />} />
          <Route path="/mei" element={<Mei />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/precos" element={<Pricing />} />
          <Route path="/contato" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <WhatsAppButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>;


export default App;