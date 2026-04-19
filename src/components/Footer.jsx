import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Mas & Mas</h3>
            <p>
              Tu aliado estratégico en el despacho de alimentos frescos y saludables 
              para empresas en toda Colombia.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">💼</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Enlaces Rápidos</h4>
            <ul className="footer-links">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#quienes-somos">Quienes Somos</a></li>
              <li><a href="#productos">Productos</a></li>
              <li><a href="#galeria">Galería</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Servicios</h4>
            <ul className="footer-links">
              <li>Despacho a Empresas</li>
              <li>Consultoría Logística</li>
              <li>Control de Calidad</li>
              <li>Entregas Programadas</li>
              <li>Soporte 24/7</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contacto</h4>
            <ul className="footer-contact">
              <li>📍 Calle 123 #45-67, Bogotá</li>
              <li>📞 +57 1 234 5678</li>
              <li>✉️ info@masymas.com.co</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Mas & Mas. Todos los derechos reservados.</p>
          <p>
            Desarrollado con ❤️ para empresas colombianas
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
