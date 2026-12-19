import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import PageTransition from './components/layout/PageTransition.jsx';
import { startSmoothScroll } from './animations/smoothScroll.js';
import Home from './pages/Home.jsx';
import './styles/global.css';
import Cursor from './components/ui/Cursor.jsx';
import ScrollProgress from './components/layout/ScrollProgess.jsx';
import BackToTopButton from './components/layout/BackToTopButton.jsx';
import { projects } from './data/projects.js';

const Work = lazy(() => import('./pages/Work.jsx'));
const CaseStudy = lazy(() => import('./pages/CaseStudy.jsx'));
const Banpro = lazy(() => import('./pages/Banpro.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Legal = lazy(() => import('./pages/Legal.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function AppRoutes() {
  useEffect(() => startSmoothScroll(), []);
  const { pathname } = useLocation();
  const knownPaths = ['/', '/work', '/work/banpro', '/work/banbpro', '/services', '/about', '/contact', '/privacy-policy', '/terms'];
  const isKnownCaseStudy = projects.some(project => pathname === `/work/${project.slug}`);
  const isNotFound = !knownPaths.includes(pathname) && !isKnownCaseStudy;

  return <>
    {!isNotFound && <>
      <PageTransition />
      <Cursor />
      <BackToTopButton/>
      <ScrollProgress/>
      <Navbar />
    </>}
    <main className={isNotFound ? 'not-found-main' : undefined}>
      <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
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
      </Suspense>
    </main>
    {!isNotFound && <Footer />}
  </>;
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
