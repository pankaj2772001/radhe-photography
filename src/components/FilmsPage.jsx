import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}>
    {children}
  </motion.div>
);

const FilmsPage = () => {
  const [lightboxUrl, setLightboxUrl] = useState(null);

  const allFilms = [
    { title: 'Priya & Arjun', type: 'Wedding Film', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=450&fit=crop' },
    { title: 'Riya & Dev', type: 'Pre-Wedding', img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=450&fit=crop' },
    { title: 'Neha\'s Ceremony', type: 'Highlights', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=450&fit=crop' },
    { title: 'Karan & Anjali', type: 'Wedding Film', img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&h=450&fit=crop' },
    { title: 'The Royal Jaipur', type: 'Destination Wedding', img: 'https://images.unsplash.com/photo-1583939411023-14783179e581?w=800&h=450&fit=crop' },
    { title: 'Sanya\'s Haldi', type: 'Ceremony', img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&h=450&fit=crop' },
  ];

  return (
    <>
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--black)' }}>
        {/* Films Hero Section */}
        <section style={{ position: 'relative', height: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: '4rem' }}>
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              backgroundImage: 'url(https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1800&q=80)', 
              backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 1
            }} 
          />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,1) 100%)', zIndex: 2 }} />
          
          <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', padding: '0 20px', marginTop: '4rem', width: '100%', boxSizing: 'border-box' }}>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 10vw, 6rem)', color: 'var(--cream)', lineHeight: 1, marginBottom: '1rem' }}>
              The Film Vault
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} style={{ fontFamily: 'var(--font-nav)', color: 'var(--silver)', letterSpacing: '0.4em', textTransform: 'uppercase', fontSize: 'clamp(0.6rem, 2vw, 0.8rem)' }}>
              Motion & Emotion
            </motion.p>
          </div>
        </section>

        <div className="container" style={{ paddingBottom: '4rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {allFilms.map((f, i) => (
              <FadeIn key={f.title + i} delay={0.1 * (i % 3)}>
                <motion.div 
                  className="interactive" 
                  whileHover="hover" 
                  onClick={() => setLightboxUrl('https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1')}
                  style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', borderRadius: 4, cursor: 'none' }}
                >
                  <motion.img src={f.img} variants={{ hover: { scale: 1.05 } }} transition={{ duration: 0.7 }} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <motion.div variants={{ hover: { backgroundColor: 'rgba(0,0,0,0.6)' } }} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div variants={{ hover: { scale: 1.15, backgroundColor: 'var(--gold)' } }} style={{ width: 60, height: 60, border: '2px solid var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Play fill="var(--white)" size={24} style={{ marginLeft: 4 }} />
                    </motion.div>
                  </motion.div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '1.5rem', background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', textAlign: 'left' }}>
                    <div style={{ color: 'var(--cream)', fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>{f.title}</div>
                    <div style={{ color: 'var(--gold)', fontFamily: 'var(--font-nav)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{f.type}</div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
      

      {lightboxUrl && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', backgroundColor: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <button className="interactive" onClick={() => setLightboxUrl(null)} style={{ position: 'absolute', top: 30, right: 30, background: 'rgba(20,20,20,0.5)', border: '1px solid var(--gold)', borderRadius: '50%', width: 50, height: 50, color: 'var(--gold)', fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10001, cursor: 'pointer', backdropFilter: 'blur(5px)' }}>&times;</button>
          <div style={{ width: '90%', maxWidth: 1000, aspectRatio: '16/9', position: 'relative', zIndex: 10000 }}>
            <iframe src={lightboxUrl} style={{ width: '100%', height: '100%', border: 'none' }} allow="autoplay; encrypted-media" allowFullScreen />
          </div>
        </div>
      )}
    </>
  );
};

export default FilmsPage;
