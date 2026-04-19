import React, { useState, useEffect } from 'react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const slides = [
    {
      id: 1,
      title: 'Instalaciones Modernas',
      description: 'Bodegas con tecnología de punta y control de temperatura para garantizar la frescura',
      image: 'warehouse'
    },
    {
      id: 2,
      title: 'Flota de Distribución',
      description: 'Vehículos refrigerados y sistema de tracking para entregas puntuales',
      image: 'truck'
    },
    {
      id: 3,
      title: 'Centro de Distribución',
      description: 'Operaciones logísticas centralizadas para máxima eficiencia',
      image: 'distribution'
    },
    {
      id: 4,
      title: 'Control de Calidad',
      description: 'Laboratorio certificado con análisis rigurosos en cada etapa',
      image: 'quality'
    },
    {
      id: 5,
      title: 'Equipo Especializado',
      description: 'Profesionales capacitados en logística y seguridad alimentaria',
      image: 'team'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const gallerySection = document.getElementById('galeria');
      if (gallerySection) {
        const rect = gallerySection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section id="galeria" className="section gallery-section">
      <div className="container">
        <h2 className={`section-title fade-in ${isVisible ? 'visible' : ''}`}>
          Galería
        </h2>
        
        <div className={`carousel fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="carousel-container">
            <div className="carousel-slide">
              <div className="slide-content">
                <div className="slide-image">
                  <div className="slide-icon">
                    {slides[currentSlide].image === 'warehouse' && (
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                        <path d="M9 9V2a2 2 0 00-2-2H5a2 2 0 00-2 2v7"/>
                      </svg>
                    )}
                    {slides[currentSlide].image === 'truck' && (
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 17H5a2 2 0 01-2-2V5a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2h-2"/>
                        <path d="M9 9h6l-2-2H9v2z"/>
                      </svg>
                    )}
                    {slides[currentSlide].image === 'distribution' && (
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                    {slides[currentSlide].image === 'quality' && (
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        <path d="M12 15l-3-3m0 0l3 3m0 0l3-3m-3 3h6"/>
                      </svg>
                    )}
                    {slides[currentSlide].image === 'team' && (
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 00-3-3.74"/>
                        <path d="M16 3.13a4 4 0 010 7.75"/>
                      </svg>
                    )}
                  </div>
                </div>
                <div className="slide-text">
                  <h3>{slides[currentSlide].title}</h3>
                  <p>{slides[currentSlide].description}</p>
                </div>
              </div>
            </div>

            <button className="carousel-btn carousel-btn-prev" onClick={prevSlide}>
              ‹
            </button>
            <button className="carousel-btn carousel-btn-next" onClick={nextSlide}>
              ›
            </button>

            <div className="carousel-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="gallery-grid">
          {slides.map((slide, index) => (
            <div 
              key={slide.id}
              className={`gallery-item fade-in ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="gallery-image">
                <div className="gallery-icon">
                  {slide.image === 'warehouse' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                      <path d="M9 9V2a2 2 0 00-2-2H5a2 2 0 00-2 2v7"/>
                    </svg>
                  )}
                  {slide.image === 'truck' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 17H5a2 2 0 01-2-2V5a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2h-2"/>
                      <path d="M9 9h6l-2-2H9v2z"/>
                    </svg>
                  )}
                  {slide.image === 'distribution' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                  {slide.image === 'quality' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      <path d="M12 15l-3-3m0 0l3-3m0 0l3 3"/>
                    </svg>
                  )}
                  {slide.image === 'team' && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 00-3-3.74"/>
                      <path d="M16 3.13a4 4 0 010 7.75"/>
                    </svg>
                  )}
                </div>
              </div>
              <div className="gallery-overlay">
                <h4>{slide.title}</h4>
                <p>{slide.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
