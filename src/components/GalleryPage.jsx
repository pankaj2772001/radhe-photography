import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}>
    {children}
  </motion.div>
);

const GalleryPage = () => {
  const [filter, setFilter] = useState('all');
  
  const categories = ['all', 'wedding', 'pre-wedding', 'baby', 'ceremony', 'events'];
  
  // Generating a massive dummy list of images for the full gallery
  const allImages = [
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=800&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=900&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1537907510278-d9ae2dcdd7d0?w=600&h=900&fit=crop', category: 'pre-wedding' },
    { src: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&h=700&fit=crop', category: 'baby' },
    { src: 'https://images.unsplash.com/photo-1583939411023-14783179e581?w=600&h=700&fit=crop', category: 'ceremony' },
    { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=800&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=750&fit=crop', category: 'pre-wedding' },
    { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&h=800&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&h=600&fit=crop', category: 'events' },
    { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&h=900&fit=crop', category: 'wedding' },
    { src: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600&h=700&fit=crop', category: 'events' },
    { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=800&fit=crop', category: 'ceremony' }
  ];

  const filtered = filter === 'all' ? allImages : allImages.filter(i => i.category === filter);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--black)' }}>
      {/* Gallery Hero Section */}
      <section style={{ position: 'relative', height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: '2rem' }}>
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: 'url(https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1800&q=80)', 
            backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 1
          }} 
        />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,1) 100%)', zIndex: 2 }} />
        
        <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', padding: '0 20px', marginTop: '4rem', width: '100%', boxSizing: 'border-box' }}>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 10vw, 6rem)', color: 'var(--cream)', lineHeight: 1, marginBottom: '1rem' }}>
            The Gallery
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} style={{ fontFamily: 'var(--font-nav)', color: 'var(--silver)', letterSpacing: '0.4em', textTransform: 'uppercase', fontSize: 'clamp(0.6rem, 2vw, 0.8rem)' }}>
            Curated Timeless Moments
          </motion.p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        <FadeIn delay={0.3}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', margin: '0 0 4rem' }}>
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

        <div className="portfolio-grid" style={{ columnCount: 3, columnGap: 20 }}>
          <motion.div layout>
            {filtered.map((item, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                key={item.src + i}
                className="interactive"
                style={{ breakInside: 'avoid', marginBottom: 20, position: 'relative', overflow: 'hidden', borderRadius: 4 }}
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
                    aspectRatio: item.src.includes('h=900') ? '600/900' : item.src.includes('h=700') ? '600/700' : item.src.includes('h=750') ? '600/750' : '600/800'
                  }} 
                />
                <motion.div 
                  variants={{ hover: { opacity: 1, y: 0 } }}
                  initial={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    position: 'absolute', bottom: 0, left: 0, width: '100%', height: '60%',
                    background: 'linear-gradient(to top, rgba(191,169,128,0.9), transparent)',
                    display: 'flex', alignItems: 'flex-end', padding: '2rem'
                  }}
                >
                  <div style={{ color: 'var(--black)', fontFamily: 'var(--font-nav)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    <span>{item.category.replace('-', ' ')}</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
