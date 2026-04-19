import React, { useEffect, useState } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('quienes-somos');
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="quienes-somos" className="section about-section">
      <div className="container">
        <h2 className={`section-title fade-in ${isVisible ? 'visible' : ''}`}>
          Sobre Nosotros
        </h2>
        
        <div className="about-content">
          <div className={`about-text fade-in ${isVisible ? 'visible' : ''}`}>
            <div className="company-intro">
              <h3>Líderes en Distribución de Alimentos Frescos</h3>
              <p>
                Con más de 15 años de experiencia en el mercado colombiano, Mas & Mas se 
                ha consolidado como el socio estratégico preferido para empresas de cadena 
                que requieren soluciones logísticas integrales para el suministro de 
                hortalizas, verduras y alimentos frescos de alta calidad.
              </p>
              <p>
                Nuestra infraestructura moderna y我们的 red de distribución nos permite 
                garantizar entregas puntuales en todo el territorio nacional, manteniendo 
                la cadena de frío y los estándares de seguridad alimentaria más exigentes.
              </p>
            </div>
            
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div className="feature-content">
                  <h4>Calidad Certificada</h4>
                  <p>Proveedores certificados y procesos bajo normas internacionales de seguridad alimentaria</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <div className="feature-content">
                  <h4>Logística Eficiente</h4>
                  <p>Fleet propia y tecnología de tracking para entregas puntuales en todo Colombia</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                  </svg>
                </div>
                <div className="feature-content">
                  <h4>Trazabilidad Total</h4>
                  <p>Sistema completo de seguimiento desde origen hasta punto de entrega final</p>
                </div>
              </div>
            </div>

            <div className="company-metrics">
              <div className="metric-item">
                <div className="metric-number">15+</div>
                <div className="metric-label">Años de Experiencia</div>
              </div>
              <div className="metric-item">
                <div className="metric-number">24/7</div>
                <div className="metric-label">Soporte Logístico</div>
              </div>
              <div className="metric-item">
                <div className="metric-number">100%</div>
                <div className="metric-label">Cumplimiento de Calidad</div>
              </div>
            </div>
          </div>
          
          <div className={`about-visual fade-in ${isVisible ? 'visible' : ''}`}>
            <div className="about-image">
              <div className="image-placeholder">
                <div className="placeholder-icon">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                </div>
                <div className="placeholder-text">
                  <h4>Instalaciones Modernas</h4>
                  <p>Bodegas con tecnología de punta y control de temperatura</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
