import React from 'react';
import './ContactForm.css';

const ContactForm = ({ formData, onChange, errors }) => {
  return (
    <div className="form-section">
      <div className="section-header">
        <span className="section-number">01</span>
        <h2>Datos de Contacto</h2>
      </div>
      <p className="section-description">
        Ingresa tus datos para que podamos comunicarnos contigo
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="nombre">
            Nombre completo <span className="required">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={onChange}
            placeholder="Juan Pérez"
            className={errors.nombre ? 'input-error' : ''}
          />
          {errors.nombre && <span className="error-message">{errors.nombre}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="correo">
            Correo electrónico <span className="required">*</span>
          </label>
          <input
            type="email"
            id="correo"
            name="correo"
            value={formData.correo}
            onChange={onChange}
            placeholder="ejemplo@correo.com"
            className={errors.correo ? 'input-error' : ''}
          />
          {errors.correo && <span className="error-message">{errors.correo}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="telefono">
            Número de teléfono <span className="required">*</span>
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            value={formData.telefono}
            onChange={onChange}
            placeholder="300 123 4567"
            className={errors.telefono ? 'input-error' : ''}
          />
          {errors.telefono && <span className="error-message">{errors.telefono}</span>}
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
