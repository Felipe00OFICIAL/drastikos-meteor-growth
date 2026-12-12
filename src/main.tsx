import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
// Redesign 03: Figtree (texto e títulos) + Geist Mono (rótulos, menu e botões)
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/600.css'
import '@fontsource/geist-mono/400.css'
import '@fontsource/geist-mono/500.css'
// Plus Jakarta Sans continua só para a página /mei, que tem visual próprio.
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/anton/400.css'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
