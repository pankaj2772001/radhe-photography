import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}>
    {children}
  </motion.div>
);

export const Films = () => {
  const [lightboxUrl, setLightboxUrl] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const films = [
    { title: 'Priya & Arjun', type: 'Wedding Film', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=675&fit=crop' },
    { title: 'Riya & Dev', type: 'Pre-Wedding', img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&h=675&fit=crop' },
    { title: 'Neha\'s Ceremony', type: 'Highlights', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=675&fit=crop' }
  ];

  const nextFilm = () => setCurrentIndex((prev) => (prev + 1) % films.length);
  const prevFilm = () => setCurrentIndex((prev) => (prev - 1 + films.length) % films.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % films.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [films.length]);

  return (
    <>
      <section id="films" className="section glass-section-darker">
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 20, backgroundImage: 'radial-gradient(var(--dark2) 2px, transparent 2.5px)', backgroundSize: '20px 20px' }} />
        <div className="text-center">
          <FadeIn><span className="label">CINEMATOGRAPHY</span></FadeIn>
          <FadeIn delay={0.1}><h2 className="section-title">Featured Films</h2></FadeIn>
          <FadeIn delay={0.2}><div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--silver)', fontStyle: 'italic', margin: '0 auto 4rem', maxWidth: 600 }}>Every love story deserves to be a film</div></FadeIn>

          <FadeIn delay={0.3}>
            <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto', aspectRatio: '16/9', overflow: 'hidden', borderRadius: 8, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="interactive"
                  onClick={() => setLightboxUrl('https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1')}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', cursor: 'none' }}
                >
                  <img src={films[currentIndex].img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div whileHover={{ scale: 1.15, backgroundColor: 'var(--gold)' }} style={{ width: 80, height: 80, border: '2px solid var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
                      <Play fill="var(--white)" size={32} style={{ marginLeft: 6 }} />
                    </motion.div>
                  </div>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '2rem', background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', textAlign: 'left' }}>
                    <div style={{ color: 'var(--cream)', fontFamily: 'var(--font-display)', fontSize: '2rem' }}>{films[currentIndex].title}</div>
                    <div style={{ color: 'var(--gold)', fontFamily: 'var(--font-nav)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{films[currentIndex].type}</div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <button className="interactive" onClick={(e) => { e.stopPropagation(); prevFilm(); }} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(20,20,20,0.5)', border: '1px solid var(--gold)', color: 'var(--gold)', width: 50, height: 50, borderRadius: '50%', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)', zIndex: 10 }}>❮</button>
              <button className="interactive" onClick={(e) => { e.stopPropagation(); nextFilm(); }} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(20,20,20,0.5)', border: '1px solid var(--gold)', color: 'var(--gold)', width: 50, height: 50, borderRadius: '50%', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)', zIndex: 10 }}>❯</button>
              
              {/* Dots */}
              <div style={{ position: 'absolute', bottom: '20px', right: '20px', display: 'flex', gap: '8px', zIndex: 10 }}>
                {films.map((_, i) => (
                  <button key={i} onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }} className="interactive" style={{ width: i === currentIndex ? 24 : 8, height: 8, borderRadius: 4, background: i === currentIndex ? 'var(--gold)' : 'rgba(255,255,255,0.3)', border: 'none', transition: 'all 0.3s' }} />
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div style={{ marginTop: '4rem', position: 'relative', zIndex: 100 }}>
              <a 
                href="#/films" 
                className="btn btn-outline-gold interactive"
              >
                View More Films
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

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

export const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const quotes = [
    { q: "Radheshyam has a magic eye. He captured our wedding with such elegance and warmth. Highly recommended!", name: "Priya Sharma", event: "Wedding, Mumbai", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&face" },
    { q: "Absolutely stunning work. Our pre-wedding shoot was incredibly fun, and the pictures are out of this world.", name: "Rahul Desai", event: "Pre-Wedding, Goa", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&face" },
    { q: "Every frame truly is a feeling. Thank you for capturing my baby shower so beautifully.", name: "Anjali Kapoor", event: "Baby Shower, Delhi", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&face" }
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % quotes.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="section glass-section text-center">
      <FadeIn><span className="label">KIND WORDS</span></FadeIn>
      <FadeIn delay={0.1}><h2 className="section-title">Words from Our Families</h2></FadeIn>

      <FadeIn delay={0.2}>
        <div style={{ maxWidth: 800, margin: '4rem auto 0', position: 'relative' }}>
          <div style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--cream)', minHeight: 120 }}>
            "{quotes[current].q}"
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
            <img src={quotes[current].img} alt="" style={{ width: 64, height: 64, borderRadius: '50%', border: '2px solid var(--dark2)', objectFit: 'cover' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-nav)', color: 'var(--cream)', fontWeight: 500 }}>{quotes[current].name}</div>
              <div style={{ color: 'var(--gold)', fontSize: '0.8rem' }}>{quotes[current].event}</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: '3rem' }}>
            {quotes.map((_, i) => (
              <button key={i} className="interactive" onClick={() => setCurrent(i)} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: i === current ? 'var(--gold)' : 'var(--silver)', border: 'none', transition: 'all 0.3s' }} />
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export const Contact = () => {
  const [success, setSuccess] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    e.target.reset();
  };

  const sessionTypes = ['Prewedding', 'Mehendi', 'Haldi', 'Engagement', 'Wedding', 'Reception', 'Other'];
  const requirementTypes = [
    'Pre-Wedding Photography', 'Pre-Wedding Cinematography', 'Fine Art Wedding Photography', 
    'Cinematic Wedding Video', 'Traditional Wedding Video', 'Aerial Photography / Videography', 
    'AI Photosharing', '360 Degree Video Booth'
  ];

  return (
    <>
    <section id="contact" className="section glass-section-dark">
      <div className="container">
        <FadeIn><span className="label">GET IN TOUCH</span></FadeIn>
        <FadeIn delay={0.1}><h2 className="section-title">Let's Create Something Beautiful</h2></FadeIn>
        
        <div className="contact-grid" style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
          
          <FadeIn delay={0.2} style={{ width: '100%', maxWidth: '800px', boxSizing: 'border-box' }}>
            <div style={{ backgroundColor: 'rgba(20,20,20,0.8)', padding: 'clamp(2rem, 5vw, 3rem) clamp(1.5rem, 5vw, 4rem)', borderRadius: 8, position: 'relative', overflow: 'hidden', border: '1px solid rgba(191,169,128,0.2)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', boxSizing: 'border-box' }}>
              <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'clamp(1rem, 4vw, 2rem)' }}>
                
                {/* Basic Info */}
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label-static">YOUR NAME *</label>
                  <input type="text" className="form-control" placeholder="E.g. Your name here" required />
                  <div className="form-line"/>
                </div>
                
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label-static">EMAIL ADDRESS *</label>
                  <input type="email" className="form-control" placeholder="E.g. myemail@email.com" required />
                  <div className="form-line"/>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label-static">PHONE NUMBER *</label>
                  <input type="tel" className="form-control" placeholder="E.g. +91 9999999999" required />
                  <div className="form-line"/>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label-static">EVENT DATE *</label>
                  <input type="date" className="form-control" placeholder="MM/DD/YYYY" required style={{ colorScheme: 'dark' }} />
                  <div className="form-line"/>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label-static">EVENT LOCATION</label>
                  <input type="text" className="form-control" placeholder="E.g. Mumbai" />
                  <div className="form-line"/>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label-static">NUMBER OF GUESTS</label>
                  <input type="number" className="form-control" placeholder="E.g. 500" />
                  <div className="form-line"/>
                </div>

                {/* Destination Wedding Radio */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label-static">DESTINATION WEDDING?</label>
                  <div className="radio-group" style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
                    <label className="custom-check interactive">
                      <input type="radio" name="destination" value="Yes" />
                      <div className="radio-mark"></div>
                      <span>Yes</span>
                    </label>
                    <label className="custom-check interactive">
                      <input type="radio" name="destination" value="No" />
                      <div className="radio-mark"></div>
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Session Type Checkboxes */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label-static">WHAT TYPE OF SESSION ARE YOU LOOKING FOR?</label>
                  <div className="checkbox-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                    {sessionTypes.map(type => (
                      <label key={type} className="custom-check interactive">
                        <input type="checkbox" name="session_type" value={type} />
                        <div className="check-mark">✓</div>
                        <span>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Requirements Checkboxes */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label-static">REQUIREMENTS</label>
                  <div className="checkbox-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                    {requirementTypes.map(type => (
                      <label key={type} className="custom-check interactive">
                        <input type="checkbox" name="requirement" value={type} />
                        <div className="check-mark">✓</div>
                        <span>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                  <label className="form-label-static">HOW DID YOU HEAR ABOUT US?</label>
                  <select className="form-control interactive" required defaultValue="">
                    <option value="" disabled>Select an option</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Referral">Friend / Family Referral</option>
                    <option value="Google">Google Search</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="form-line"/>
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                  <label className="form-label-static">TELL US MORE ABOUT THIS PROJECT</label>
                  <textarea className="form-control" placeholder="Share your vision..." style={{ height: '120px', paddingTop: '1rem' }}></textarea>
                  <div className="form-line"/>
                </div>

                <div style={{ gridColumn: '1 / -1', marginTop: '2rem' }}>
                  <button type="submit" className="btn btn-gold interactive" style={{ width: '100%', padding: '1.2rem', fontSize: '1rem' }}>Send Enquiry</button>
                </div>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <AnimatePresence>
      {success && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          style={{ 
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', 
            background: 'rgba(5,5,5,0.8)', backdropFilter: 'blur(16px)', 
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
            zIndex: 9999999 
          }}
        >
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15, delay: 0.1 }}
            style={{ color: 'var(--gold)', fontSize: '3rem', marginBottom: '2rem', border: '2px solid var(--gold)', borderRadius: '50%', width: 100, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ✓
          </motion.div>
          <motion.h3 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 5vw, 4.5rem)', letterSpacing: '0.05em' }}
          >
            Thank You!
          </motion.h3>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ color: 'var(--cream)', fontFamily: 'var(--font-nav)', fontSize: '0.9rem', marginTop: '1rem', textTransform: 'uppercase', letterSpacing: '0.2em', textAlign: 'center', maxWidth: 600, lineHeight: 1.8 }}
          >
            Your enquiry has been received.<br/>We will be in touch with you shortly.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};
