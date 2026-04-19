import React, { useEffect, useState } from 'react';

const Products = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('todos');

  useEffect(() => {
    const handleScroll = () => {
      const productsSection = document.getElementById('productos');
      if (productsSection) {
        const rect = productsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { id: 'todos', name: 'Todos' },
    { id: 'hortalizas', name: 'Hortalizas' },
    { id: 'verduras', name: 'Verduras' },
    { id: 'frutas', name: 'Frutas' },
    { id: 'tuberculos', name: 'Tubérculos' }
  ];

  const products = [
    { id: 1, name: 'Tomate Chonto', category: 'hortalizas', description: 'Variedad de alta calidad', availability: 'Disponible todo el año' },
    { id: 2, name: 'Lechuga Crespa', category: 'verduras', description: 'Fresca y crujiente', availability: 'Disponible todo el año' },
    { id: 3, name: 'Zanahoria Baby', category: 'hortalizas', description: 'Dulce y tierna', availability: 'Disponible todo el año' },
    { id: 4, name: 'Cebolla Blanca', category: 'hortalizas', description: 'Sabor suave y versátil', availability: 'Disponible todo el año' },
    { id: 5, name: 'Pimentón Verde', category: 'hortalizas', description: 'Fresco y nutritivo', availability: 'Disponible todo el año' },
    { id: 6, name: 'Brócoli', category: 'verduras', description: 'Alta en vitaminas', availability: 'Disponible todo el año' },
    { id: 7, name: 'Papa Criolla', category: 'tuberculos', description: 'Variedad colombiana', availability: 'Disponible todo el año' },
    { id: 8, name: 'Aguacate Hass', category: 'frutas', description: 'Calidad premium', availability: 'Disponible todo el año' },
    { id: 9, name: 'Espinaca Orgánica', category: 'verduras', description: 'Certificada y fresca', availability: 'Disponible todo el año' },
    { id: 10, name: 'Remolacha', category: 'hortalizas', description: 'Color intenso y sabor dulce', availability: 'Disponible todo el año' },
    { id: 11, name: 'Yuca', category: 'tuberculos', description: 'Textura ideal para procesamiento', availability: 'Disponible todo el año' },
    { id: 12, name: 'Banano', category: 'frutas', description: 'Variedad Cavendish', availability: 'Disponible todo el año' }
  ];

  const filteredProducts = selectedCategory === 'todos' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <section id="productos" className="section products-section">
      <div className="container">
        <h2 className={`section-title fade-in ${isVisible ? 'visible' : ''}`}>
          Nuestros Productos
        </h2>
        
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id}
              className={`product-card fade-in ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="product-image">
                <div className="product-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                  </svg>
                </div>
              </div>
              <div className="product-info">
                <div className="product-header">
                  <h3 className="product-name">{product.name}</h3>
                  <span className="product-category">{categories.find(cat => cat.id === product.category)?.name}</span>
                </div>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-availability">{product.availability}</span>
                  <button className="btn btn-small">
                    <span>Consultar</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="products-cta">
          <h3>¿No encuentras lo que buscas?</h3>
          <p>Contáctanos para conocer nuestra oferta completa</p>
          <a href="#contacto" className="btn">Contactar Asesor</a>
        </div>
      </div>
    </section>
  );
};

export default Products;
