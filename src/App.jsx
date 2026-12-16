import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import PageTransition from './components/layout/PageTransition.jsx';
import { startSmoothScroll } from './animations/smoothScroll.js';
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Banpro from './pages/Banpro.jsx';
import Services from './pages/Services.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';
import './styles/global.css';
import Cursor from './components/ui/Cursor.jsx';
import ScrollProgress from './components/layout/ScrollProgess.jsx';
import BackToTopButton from './components/layout/BackToTopButton.jsx';

function AppRoutes() {
  useEffect(() => startSmoothScroll(), []);
  const { pathname } = useLocation();
  const knownPaths = ['/', '/work', '/work/banpro', '/work/banbpro', '/services', '/about', '/contact', '/privacy-policy', '/terms'];
  const isNotFound = !knownPaths.includes(pathname) && !/^\/work\/[^/]+$/.test(pathname);

  return <>
    {!isNotFound && <>
      <PageTransition />
      <Cursor />
      <BackToTopButton/>
      <ScrollProgress/>
      <Navbar />
    </>}
    <main className={isNotFound ? 'not-found-main' : undefined}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/banpro" element={<Banpro />} />
        <Route path="/work/banbpro" element={<Navigate to="/work/banpro" replace />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<Legal type="privacy-policy" />} />
        <Route path="/terms" element={<Legal type="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    {!isNotFound && <Footer />}
  </>;
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
