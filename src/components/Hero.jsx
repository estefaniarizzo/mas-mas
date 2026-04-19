import React, { useEffect, useState } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
          <div className="hero-grid">
            <div className="hero-text">
              <div className="hero-badge">
                <span>Líderes en Distribución</span>
              </div>
              <h1 className="hero-title">
                <span className="hero-title-main">Mas & Mas</span>
                <span className="hero-title-sub">Soluciones Logísticas para la Cadena de Suministro</span>
              </h1>
              <p className="hero-description">
                Especialistas en el despacho y distribución de hortalizas, verduras y alimentos frescos 
                para empresas de cadena a nivel nacional. Garantizamos calidad, trazabilidad y 
                cumplimiento de estándares de seguridad alimentaria en cada entrega.
              </p>
              <div className="hero-features">
                <div className="feature-point">
                  <div className="feature-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <span>Calidad Certificada</span>
                </div>
                <div className="feature-point">
                  <div className="feature-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <span>Entrega Rápida</span>
                </div>
                <div className="feature-point">
                  <div className="feature-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                    </svg>
                  </div>
                  <span>Trazabilidad Total</span>
                </div>
              </div>
              <div className="hero-buttons">
                <a href="#productos" className="btn">
                  <span>Catálogo de Productos</span>
                </a>
                <a href="#contacto" className="btn btn-outline">
                  <span>Solicitar Cotización</span>
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-container">
                <div className="hero-image">
                  <div className="image-placeholder">
                    <div className="placeholder-icon">
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                      </svg>
                    </div>
                    <div className="placeholder-text">
                      <h4>Logística Profesional</h4>
                      <p>Infraestructura moderna para garantizar frescura</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">15+</div>
                  <div className="stat-label">Años de Experiencia</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">1,200+</div>
                  <div className="stat-label">Clientes Corporativos</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">98%</div>
                  <div className="stat-label">Cumplimiento de Entrega</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
