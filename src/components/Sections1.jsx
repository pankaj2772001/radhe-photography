import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

export const Hero = () => {
  const images = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=1800&q=80',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1800&q=80',
    'https://images.unsplash.com/photo-1583939411023-14783179e581?w=1800&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1800&q=80'
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" style={{ height: '100vh', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', overflow: 'hidden' }}>
      {images.map((img, i) => (
        <motion.div
          key={img}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ 
            opacity: i === current ? 1 : 0,
            scale: i === current ? 1.08 : 1
          }}
          transition={{ 
            opacity: { duration: 1.5 },
            scale: { duration: 7, ease: "linear" }
          }}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 1
          }}
        />
      ))}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
        background: 'linear-gradient(135deg, rgba(10,10,10,0.78), rgba(10,10,10,0.42), rgba(10,10,10,0.72))', zIndex: 2
      }} />

      <div style={{ position: 'relative', zIndex: 3, padding: '0 20px', maxWidth: 900, width: '100%', boxSizing: 'border-box' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ fontFamily: 'var(--font-nav)', fontSize: 'clamp(0.45rem, 2vw, 0.55rem)', color: 'var(--gold)', letterSpacing: '0.4em', marginBottom: '2rem' }}>PHOTOGRAPHER & CINEMATOGRAPHER</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} style={{ fontSize: 'clamp(2.5rem, 12vw, 9rem)', lineHeight: 1, marginBottom: '0.5rem' }}>Radhe</motion.h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 10vw, 7rem)', color: 'var(--gold)', fontStyle: 'italic', lineHeight: 1, marginBottom: '2rem' }}>Photography</motion.div>
        <motion.div initial={{ width: 0 }} animate={{ width: 'min(180px, 50vw)' }} transition={{ delay: 1.1, duration: 1 }} style={{ height: 1, backgroundColor: 'var(--gold)', margin: '0 auto 2rem' }} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.2rem, 4vw, 1.5rem)', color: 'var(--cream)', fontStyle: 'italic', marginBottom: '3rem' }}>Every Frame, A Feeling</motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#portfolio" className="btn btn-gold interactive" style={{ minWidth: '160px' }}>View Portfolio</a>
          <a href="#contact" className="btn btn-outline interactive" style={{ minWidth: '160px' }}>Book a Session</a>
        </motion.div>
      </div>

      <div style={{ position: 'absolute', bottom: 40, right: '5%', zIndex: 3, fontFamily: 'var(--font-nav)', fontSize: '0.8rem', color: 'var(--cream)', letterSpacing: '0.1em' }}>
        0{current + 1} / 0{images.length}
      </div>
    </section>
  );
};

const AnimatedNumber = ({ end, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView && typeof end === 'number') {
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();
      const update = (time) => {
        const p = Math.min((time - startTime) / duration, 1);
        const easeOut = 1 - Math.pow(1 - p, 4);
        setCount(Math.floor(easeOut * end));
        if (p < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }
  }, [inView, end]);

  return (
    <div ref={ref}>
      {prefix ? (
        <div style={{ fontSize: '2.5rem', marginTop: '1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--gold)', lineHeight: 1 }}>{prefix}</div>
      ) : (
        <div style={{ fontSize: '3.5rem', fontFamily: 'var(--font-display)', color: 'var(--gold)', lineHeight: 1, marginBottom: '0.5rem' }}>
          {count}{end > 5 ? '+' : ''}{suffix}
        </div>
      )}
    </div>
  );
};

export const About = () => {
  return (
    <section id="about" className="section glass-section">
      <div className="container">
        <FadeIn><span className="label">OUR STORY</span></FadeIn>
        <FadeIn delay={0.1}><h2 className="section-title">The Man Behind the Lens</h2></FadeIn>
        <FadeIn delay={0.2}><div style={{ height: 1, width: 60, backgroundColor: 'var(--gold)', marginBottom: '2rem' }} /></FadeIn>
        
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '6rem', alignItems: 'center' }}>
          <FadeIn delay={0.3}>
            <div style={{ position: 'relative', paddingRight: 16, paddingBottom: 16 }}>
              <div style={{ position: 'absolute', top: 16, left: 16, right: -16, bottom: -16, border: '2px solid var(--gold)', zIndex: 0 }} />
              <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80" alt="Radheshyam" style={{ position: 'relative', zIndex: 1, aspectRatio: '3/4', objectFit: 'cover', width: '100%' }} />
            </div>
          </FadeIn>
          <div>
            <FadeIn delay={0.4}><p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Hello, I'm Radheshyam Gupta. For me, photography is more than just capturing images—it's about preserving the raw, unfiltered emotions that make each story uniquely yours.</p></FadeIn>
            <FadeIn delay={0.5}><p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>With over 10 years of experience traversing across India, my journey has been dedicated to documenting love, culture, and life's most profound celebrations.</p></FadeIn>
            <FadeIn delay={0.6}><p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>I believe that every family deserves heirloom-quality memories. My approach is unobtrusive and deeply cinematic.</p></FadeIn>
            <FadeIn delay={0.7}><div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '2.5rem', color: 'var(--gold)', marginTop: '2rem' }}>Radheshyam Gupta</div></FadeIn>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', marginTop: '4rem', borderTop: '1px solid rgba(191,169,128,0.2)', paddingTop: '3rem', textAlign: 'center' }}>
          <FadeIn delay={0.1}>
            <AnimatedNumber end={500} />
            <div className="stat-label" style={{ fontFamily: 'var(--font-nav)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Weddings</div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <AnimatedNumber end={10} />
            <div className="stat-label" style={{ fontFamily: 'var(--font-nav)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Years</div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <AnimatedNumber end={5} suffix="★" />
            <div className="stat-label" style={{ fontFamily: 'var(--font-nav)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Rating</div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <AnimatedNumber end={0} prefix="Pan India" />
            <div className="stat-label" style={{ fontFamily: 'var(--font-nav)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Coverage</div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [isMobile, setIsMobile] = useState(false);
  const sliderRef = React.useRef(null);
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-slide functionality for mobile
  useEffect(() => {
    if (!isMobile || !sliderRef.current) return;
    
    const slider = sliderRef.current;
    const slideInterval = setInterval(() => {
      // 85vw + 1rem gap (16px) is roughly the width of one slide
      const slideWidth = (window.innerWidth * 0.85) + 16; 
      
      // If we are at the end of the scroll, smoothly snap back to the beginning
      if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 20) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        slider.scrollBy({ left: slideWidth, behavior: 'smooth' });
      }
    }, 2500);

    return () => clearInterval(slideInterval);
  }, [isMobile]);
  
  const categories = ['all', 'wedding', 'pre-wedding', 'baby', 'ceremony', 'video'];
  
  const items = [
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=800&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=900&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1537907510278-d9ae2dcdd7d0?w=600&h=900&fit=crop', category: 'pre-wedding' },
    { src: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=700&fit=crop', category: 'baby' },
    { src: 'https://images.unsplash.com/photo-1583939411023-14783179e581?w=600&h=700&fit=crop', category: 'ceremony' },
    { src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=600&fit=crop', category: 'video' },
    { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=800&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=750&fit=crop', category: 'pre-wedding' }
  ];

  const filtered = filter === 'all' ? items : items.filter(i => i.category === filter);

  return (
    <section id="portfolio" className="section glass-section-dark">
      <div className="text-center">
        <FadeIn><span className="label">OUR WORK</span></FadeIn>
        <FadeIn delay={0.1}><h2 className="section-title">Moments We've Captured</h2></FadeIn>
        
        {!isMobile && (
          <FadeIn delay={0.2}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '3rem 0 4rem' }}>
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setFilter(cat)}
                  className="interactive"
                  style={{
                    background: filter === cat ? 'var(--gold)' : 'transparent',
                    color: filter === cat ? 'var(--black)' : 'var(--silver)',
                    border: filter === cat ? '1px solid var(--gold)' : '1px solid var(--dark2)',
                    padding: '0.5rem 1.5rem', borderRadius: 30, fontFamily: 'var(--font-nav)',
                    fontSize: '0.8rem', transition: '0.3s'
                  }}
                >
                  {cat.replace('-', ' ').toUpperCase()}
                </button>
              ))}
            </div>
          </FadeIn>
        )}

        <motion.div 
          ref={sliderRef}
          layout
          style={isMobile ? {
            display: 'flex', overflowX: 'auto', gap: '1rem', paddingBottom: '2rem',
            scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none', msOverflowStyle: 'none', marginTop: '3rem'
          } : { columnCount: 3, columnGap: 20 }}
        >
          {(isMobile ? items : filtered).map((item, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              key={item.src}
              className="interactive"
              style={{ 
                breakInside: 'avoid', 
                marginBottom: isMobile ? 0 : 20, 
                position: 'relative', 
                overflow: 'hidden', 
                borderRadius: 4,
                scrollSnapAlign: 'center',
                width: isMobile ? '85vw' : '100%',
                flexShrink: 0
              }}
              whileHover="hover"
            >
                <motion.img 
                  src={item.src} 
                  variants={{ hover: { scale: 1.06 } }}
                  transition={{ duration: 0.7 }}
                  style={{ 
                    width: '100%', 
                    display: 'block', 
                    backgroundColor: 'var(--dark2)',
                    objectFit: 'cover',
                    aspectRatio: item.src.includes('h=900') ? '600/900' : item.src.includes('h=700') ? '600/700' : '600/800'
                  }} 
                />
                <motion.div 
                  variants={{ hover: { opacity: 1, y: 0 } }}
                  initial={isMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    position: 'absolute', bottom: 0, left: 0, width: '100%', height: '60%',
                    background: 'linear-gradient(to top, rgba(191,169,128,0.9), transparent)',
                    display: 'flex', alignItems: 'flex-end', padding: '2rem'
                  }}
                >
                  <div style={{ color: 'var(--black)', fontFamily: 'var(--font-nav)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <span>{item.category.replace('-', ' ')}</span>
                    <span>&rarr;</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
        </motion.div>

        <FadeIn delay={0.3}>
          <div style={{ marginTop: '4rem', position: 'relative', zIndex: 100 }}>
            <a 
              href="#/gallery" 
              className="btn btn-outline-gold interactive"
            >
              View Full Gallery
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
