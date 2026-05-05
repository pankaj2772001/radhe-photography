import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import WebGLBackground from './components/WebGLBackground';
import { Cursor, Navbar, Footer } from './components/Layout';
import { Hero, About, Portfolio } from './components/Sections1';
import { Films, Testimonials, Contact } from './components/Sections2';
import GalleryPage from './components/GalleryPage';
import FilmsPage from './components/FilmsPage';
import { AnimatePresence, motion } from 'framer-motion';
import { Aperture, ArrowUp } from 'lucide-react';

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    let current = 0;
    const interval = setInterval(() => {
      // Create a non-linear luxury loading feeling
      current += Math.floor(Math.random() * 6) + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        // Pause exactly at 100% for 600ms to build suspense
        setTimeout(() => {
          document.body.style.overflow = '';
          onComplete();
        }, 600); 
      }
      setProgress(current);
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ y: '-100vh' }}
      transition={{ duration: 1.4, ease: [0.85, 0, 0.15, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh',
        backgroundColor: '#000000', zIndex: 9999999, pointerEvents: 'auto',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'
      }}
    >
      {/* Central Minimalist Logo */}
      <motion.div
        initial={{ opacity: 0, y: 15, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'var(--cream)', letterSpacing: '0.15em', lineHeight: 1 }}>
          Radhe
        </div>
      </motion.div>

      {/* Progress Bar & Text Container */}
      <div style={{ position: 'absolute', bottom: '8%', width: '100%', padding: '0 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ fontFamily: 'var(--font-nav)', fontSize: '0.65rem', color: 'var(--silver)', textTransform: 'uppercase', letterSpacing: '0.4em' }}>
          Loading Experience
        </div>
        <div style={{ fontFamily: 'var(--font-nav)', fontSize: '4rem', color: 'var(--cream)', fontWeight: '300', letterSpacing: '-0.02em', lineHeight: 0.8 }}>
          {progress}
          <span style={{ fontSize: '1.2rem', color: 'var(--gold)', marginLeft: '6px' }}>%</span>
        </div>
      </div>
      
      {/* Absolute Bottom Thin Progress Line */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.05)' }}>
        <motion.div
          animate={{ scaleX: progress / 100 }}
          transition={{ duration: 0.1, ease: 'linear' }}
          style={{ width: '100%', height: '100%', backgroundColor: 'var(--gold)', transformOrigin: 'left' }}
        />
      </div>
    </motion.div>
  );
};

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="interactive"
          style={{
            position: 'fixed',
            bottom: 'clamp(20px, 4vw, 40px)',
            right: 'clamp(20px, 4vw, 40px)',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: 'rgba(10,10,10,0.8)',
            border: '1px solid var(--gold)',
            color: 'var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 9999,
            backdropFilter: 'blur(5px)'
          }}
        >
          <ArrowUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleHash = (e) => {
      const isInitialMount = !e; // If called directly without an event, it's the initial mount
      
      if (window.location.hash === '#/gallery') {
        setCurrentPage('gallery');
        // Wait for exit transition to finish before instantly jumping to top
        setTimeout(() => {
          if (window.lenis) window.lenis.scrollTo(0, { immediate: true });
          else window.scrollTo(0, 0);
        }, 500);
      } else if (window.location.hash === '#/films') {
        setCurrentPage('films');
        setTimeout(() => {
          if (window.lenis) window.lenis.scrollTo(0, { immediate: true });
          else window.scrollTo(0, 0);
        }, 500);
      } else {
        setCurrentPage('home');
        
        // Only trigger scroll if this is NOT an initial page refresh/load!
        if (!isInitialMount && window.location.hash && window.location.hash.startsWith('#') && !window.location.hash.startsWith('#/')) {
          const targetHash = window.location.hash;
          
          // Wait 1000ms to allow Framer Motion exit animation AND CSS Masonry layouts to fully settle
          setTimeout(() => {
            const targetEl = document.querySelector(targetHash);
            if (targetEl) {
              if (window.lenis) {
                window.lenis.resize(); // Force layout update
                // Use a beautiful smooth transition instead of instant snapping!
                window.lenis.scrollTo(targetEl, { offset: 0, immediate: false, duration: 1.5 });
              } else {
                targetEl.scrollIntoView({ behavior: 'smooth' });
              }
            }
          }, 1000);
        } else if (!window.location.hash || window.location.hash === '#') {
          window.scrollTo(0, 0);
        }
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash(); // Initial mount call

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      window.removeEventListener('hashchange', handleHash);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <WebGLBackground />
      <Cursor />
      <Navbar />
      
      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.main 
            key="home"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <About />
            <Portfolio />
            <Films />
            <Testimonials />
            <Contact />
          </motion.main>
        ) : currentPage === 'gallery' ? (
          <motion.main 
            key="gallery"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.5 }}
          >
            <GalleryPage />
          </motion.main>
        ) : (
          <motion.main 
            key="films"
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.5 }}
          >
            <FilmsPage />
          </motion.main>
        )}
      </AnimatePresence>
      
      <ScrollToTopButton />
      <Footer />
    </>
  );
}

export default App;
