import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Play } from 'lucide-react';

export const navLinks = [
  { name: 'Home', href: '/#home', id: '#home' },
  { name: 'About', href: '/#about', id: '#about' },
  { name: 'Portfolio', href: '/#portfolio', id: '#portfolio' },
  { name: 'Gallery', href: '#/gallery', id: null },
  { name: 'Films', href: '#/films', id: null },
  { name: 'Contact', href: '/#contact', id: '#contact' },
];

export const Cursor = () => {
  const [position, setPosition] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Disable on mobile
    if (window.innerWidth <= 768) return;

    const handleMouseMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    const handleMouseOver = (e) => {
      if (['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) || e.target.closest('.interactive')) {
        setIsHovering(true);
      }
    };
    const handleMouseOut = () => setIsHovering(false);
    
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  if (typeof window !== 'undefined' && window.innerWidth <= 768) return null;

  return (
    <>
      <motion.div
        className="cursor-dot"
        animate={{
          x: position.x,
          y: position.y,
          scale: isClicking ? 0.8 : isHovering ? 2 : 1,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.15 }}
        style={{
          position: 'fixed', top: -4, left: -4, width: 8, height: 8,
          backgroundColor: 'var(--gold)', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 999999
        }}
      />
      <motion.div
        className="cursor-ring"
        animate={{
          x: position.x,
          y: position.y,
          scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? 'rgba(191, 169, 128, 0.1)' : 'transparent',
          borderColor: isHovering ? 'transparent' : 'var(--gold)'
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 25, mass: 0.5 }}
        style={{
          position: 'fixed', top: -16, left: -16, width: 32, height: 32,
          border: '1px solid var(--gold)', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 999998
        }}
      />
    </>
  );
};

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    if (window.lenis) {
      window.lenis.scrollTo(id);
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (link.href.startsWith('#/')) {
      window.location.hash = link.href.replace('#', '');
      return;
    }
    
    if (window.location.hash.startsWith('#/')) {
      window.location.hash = link.id; // Route to home and set anchor
      // App.jsx will handle the scroll after mounting
    } else {
      if (window.lenis) {
        window.lenis.scrollTo(link.id);
      } else {
        document.querySelector(link.id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, width: '100%',
        padding: scrolled ? '1rem 5%' : '1.5rem 5%',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        zIndex: 1000, transition: 'all 0.5s ease',
        backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(191, 169, 128, 0.12)' : '1px solid transparent'
      }}>
        <a href="#home" onClick={(e) => handleNavClick(e, { href: '#home', id: '#home' })} className="interactive" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: scrolled ? '0.5rem' : '0.8rem', transition: 'all 0.3s ease' }}>
            <div style={{ width: scrolled ? '15px' : '25px', height: '2px', backgroundColor: 'var(--cream)', transition: 'all 0.3s ease' }} />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: scrolled ? '1.8rem' : '2.8rem', color: 'var(--cream)', letterSpacing: '0.05em', transition: 'all 0.3s ease', lineHeight: 1 }}>
              Radhe
            </div>
            <div style={{ width: scrolled ? '15px' : '25px', height: '2px', backgroundColor: 'var(--cream)', transition: 'all 0.3s ease' }} />
          </div>
          
          <div style={{ fontFamily: 'var(--font-nav)', fontSize: scrolled ? '0.55rem' : '0.75rem', color: 'rgba(255, 255, 255, 0.7)', textTransform: 'uppercase', letterSpacing: '0.5em', marginTop: scrolled ? '0.2rem' : '0.4rem', marginLeft: '0.5em', transition: 'all 0.3s ease' }}>
            Photography
          </div>
        </a>

        {/* Desktop Links */}
        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }} className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} onClick={(e) => handleNavClick(e, link)} style={{
                fontFamily: 'var(--font-nav)', fontSize: '0.8rem', textTransform: 'uppercase',
                letterSpacing: '0.1em', color: 'var(--cream)', position: 'relative', padding: '0.5rem 0'
              }} className="nav-link interactive">
                {link.name}
                <motion.div style={{
                  position: 'absolute', bottom: 0, left: 0, height: 1, backgroundColor: 'var(--gold)'
                }}
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                />
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" onClick={(e) => handleNavClick(e, { href: '#contact', id: '#contact' })} className="btn btn-gold interactive desktop-nav" style={{ padding: '0.75rem 1.5rem', fontSize: '0.75rem' }}>
          Book Now
        </a>

        {/* Mobile Toggle */}
        <button className="mobile-toggle interactive" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{
          background: 'none', border: 'none', color: 'var(--cream)', display: 'none'
        }}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh',
              backgroundColor: 'var(--black)', zIndex: 999, display: 'flex',
              flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '2rem'
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{
                  fontFamily: 'var(--font-nav)', fontSize: '1.5rem', textTransform: 'uppercase',
                  letterSpacing: '0.1em', color: 'var(--cream)'
                }}
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        @media(max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </>
  );
};

export const Footer = () => {
  const handleFooterNavClick = (e, link) => {
    e.preventDefault();
    if (link.href.startsWith('#/')) {
      window.location.hash = link.href.replace('#', '');
      return;
    }
    
    if (window.location.hash.startsWith('#/')) {
      window.location.hash = link.id; // Route to home and set anchor
    } else {
      if (window.lenis) window.lenis.scrollTo(link.id);
      else document.querySelector(link.id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="section glass-section-darker text-center" style={{ paddingBottom: '3rem' }}>
      <a href="#home" className="interactive" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', margin: '0 auto 2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <div style={{ width: '40px', height: '2px', backgroundColor: 'var(--cream)' }} />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '4.5rem', color: 'var(--cream)', letterSpacing: '0.05em', lineHeight: 1 }}>
            Radhe
          </div>
          <div style={{ width: '40px', height: '2px', backgroundColor: 'var(--cream)' }} />
        </div>
        
        <div style={{ fontFamily: 'var(--font-nav)', fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.7)', textTransform: 'uppercase', letterSpacing: '0.5em', marginTop: '1rem', marginLeft: '0.5em' }}>
          Photography
        </div>
      </a>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontStyle: 'italic', color: 'var(--gold)', marginBottom: '3rem' }}>
        Every Frame, A Feeling
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        {navLinks.map(link => (
          <a key={link.name} href={link.href} onClick={(e) => handleFooterNavClick(e, link)} className="interactive" style={{
            fontFamily: 'var(--font-nav)', fontSize: '0.8rem', textTransform: 'uppercase',
            letterSpacing: '0.1em', color: 'var(--cream)'
          }}>
            {link.name}
          </a>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '4rem' }}>
        <a href="#" className="interactive" style={{ color: 'var(--cream)' }}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        <a href="#" className="interactive" style={{ color: 'var(--cream)' }}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
        </a>
        <a href="#" className="interactive" style={{ color: 'var(--cream)' }}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
        </a>
      </div>

      <div style={{ width: '60%', height: 1, backgroundColor: 'rgba(191,169,128,0.2)', margin: '0 auto 3rem' }} />
      
      <div style={{ fontSize: '0.85rem', color: 'var(--silver)' }}>
        &copy; {new Date().getFullYear()} Radhe Photography by Radheshyam Gupta. All Rights Reserved. | Crafted with &hearts; in India
      </div>
    </footer>
  );
};
