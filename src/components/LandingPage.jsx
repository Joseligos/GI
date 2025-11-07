import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            Construimos Tus Sueños <br />
            <span className="hero-highlight">Con Excelencia y Calidad</span>
          </h1>
          <p className="hero-description">
            Más de 10 años transformando espacios con proyectos de construcción 
            y remodelación de alta calidad. Tu proyecto merece lo mejor.
          </p>
          <Link to="/cotizacion" className="cta-button">
            <span>Solicita tu Cotización Gratis</span>
            <svg className="cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
        <div className="hero-scroll-indicator">
          <span>Descubre más</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Nuestros Servicios</h2>
          <p className="section-subtitle">
            Soluciones integrales para cada etapa de tu proyecto
          </p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🏗️</div>
              <h3>Construcción</h3>
              <p>
                Proyectos residenciales y comerciales desde los cimientos hasta el acabado final, 
                con los más altos estándares de calidad.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🔨</div>
              <h3>Remodelación</h3>
              <p>
                Transformamos espacios existentes adaptándolos a tus necesidades y estilo, 
                respetando tiempos y presupuesto.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">✨</div>
              <h3>Acabados</h3>
              <p>
                Detalles de acabado que marcan la diferencia: pisos, pintura, carpintería 
                y todo lo necesario para un resultado impecable.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">📐</div>
              <h3>Diseño y Planeación</h3>
              <p>
                Asesoría profesional desde la concepción del proyecto, con visualización 3D 
                para que veas tu proyecto antes de construir.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Ampliaciones</h3>
              <p>
                Aumenta el espacio de tu hogar o negocio con ampliaciones diseñadas 
                para integrarse perfectamente con la estructura existente.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🛠️</div>
              <h3>Mantenimiento</h3>
              <p>
                Servicio de mantenimiento preventivo y correctivo para mantener 
                tu inversión en perfectas condiciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-us-section">
        <div className="container">
          <h2 className="section-title">¿Por Qué Elegirnos?</h2>
          
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-number">01</div>
              <h3>Experiencia Comprobada</h3>
              <p>Más de 10 años en el sector con cientos de proyectos exitosos</p>
            </div>

            <div className="feature-item">
              <div className="feature-number">02</div>
              <h3>Calidad Garantizada</h3>
              <p>Utilizamos materiales de primera calidad y mano de obra especializada</p>
            </div>

            <div className="feature-item">
              <div className="feature-number">03</div>
              <h3>Transparencia Total</h3>
              <p>Cotizaciones claras, sin costos ocultos ni sorpresas</p>
            </div>

            <div className="feature-item">
              <div className="feature-number">04</div>
              <h3>Cumplimiento de Plazos</h3>
              <p>Respetamos los tiempos acordados para la entrega de tu proyecto</p>
            </div>

            <div className="feature-item">
              <div className="feature-number">05</div>
              <h3>Visualización 3D</h3>
              <p>Ve tu proyecto antes de construirlo con nuestras renderizaciones 3D</p>
            </div>

            <div className="feature-item">
              <div className="feature-number">06</div>
              <h3>Atención Personalizada</h3>
              <p>Acompañamiento en cada etapa del proceso, desde la cotización hasta la entrega</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h2 className="section-title">Nuestro Proceso</h2>
          <p className="section-subtitle">Simple, claro y profesional</p>
          
          <div className="process-timeline">
            <div className="timeline-item">
              <div className="timeline-marker">1</div>
              <div className="timeline-content">
                <h3>Solicita tu Cotización</h3>
                <p>Completa nuestro formulario en línea con los detalles de tu proyecto</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">2</div>
              <div className="timeline-content">
                <h3>Visita Técnica</h3>
                <p>Nuestro equipo visita el sitio para tomar medidas y evaluar necesidades</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">3</div>
              <div className="timeline-content">
                <h3>Cotización y Diseño 3D</h3>
                <p>Recibes una cotización detallada junto con visualización 3D del proyecto</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">4</div>
              <div className="timeline-content">
                <h3>Ejecución del Proyecto</h3>
                <p>Iniciamos la obra con seguimiento constante y comunicación transparente</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">5</div>
              <div className="timeline-content">
                <h3>Entrega Final</h3>
                <p>Tu proyecto terminado, listo para disfrutar, con garantía de calidad</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>¿Listo para Comenzar tu Proyecto?</h2>
            <p>
              Obtén una cotización personalizada sin compromiso. Nuestro equipo de expertos 
              está listo para convertir tus ideas en realidad.
            </p>
            <Link to="/cotizacion" className="cta-button cta-button-large">
              <span>Solicitar Cotización Ahora</span>
              <svg className="cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
