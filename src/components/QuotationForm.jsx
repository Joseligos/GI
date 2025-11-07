import React, { useState } from 'react';
import ContactForm from './ContactForm';
import ProjectContext from './ProjectContext';
import VisitScheduler from './VisitScheduler';
import './QuotationForm.css';

const QuotationForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    descripcion: '',
    archivos: [],
    fechaVisita: '',
    horaVisita: '',
    direccion: '',
    comentarios: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === 'archivos' && files) {
      setFormData(prev => ({
        ...prev,
        archivos: [...prev.archivos, ...Array.from(files)]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validación datos de contacto
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
      newErrors.correo = 'Ingresa un correo válido';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!/^\d{10}$/.test(formData.telefono.replace(/\s/g, ''))) {
      newErrors.telefono = 'Ingresa un número de teléfono válido (10 dígitos)';
    }

    // Validación contexto del proyecto
    if (!formData.descripcion.trim()) {
      newErrors.descripcion = 'La descripción del proyecto es requerida';
    } else if (formData.descripcion.trim().length < 20) {
      newErrors.descripcion = 'La descripción debe tener al menos 20 caracteres';
    }

    // Validación agendamiento
    if (!formData.fechaVisita) {
      newErrors.fechaVisita = 'Selecciona una fecha para la visita';
    }

    if (!formData.horaVisita) {
      newErrors.horaVisita = 'Selecciona un horario para la visita';
    }

    if (!formData.direccion.trim()) {
      newErrors.direccion = 'La dirección es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log('✅ Formulario válido - Datos:', formData);
      setIsSubmitted(true);
      
      // Aquí se enviaría la información al backend
      // fetch('/api/cotizacion', { method: 'POST', body: JSON.stringify(formData) })
      
      // Scroll hacia arriba para mostrar mensaje de éxito
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      console.log('❌ Errores en el formulario:', errors);
      // Scroll al primer error
      const firstErrorElement = document.querySelector('.input-error');
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>¡Cotización Enviada Exitosamente!</h2>
          <p>
            Gracias por confiar en <strong>Construcciones Trujillo y Acabados S.A.S.</strong>
          </p>
          <p className="success-details">
            Hemos recibido tu solicitud de cotización. Nuestro equipo técnico te visitará el{' '}
            <strong>{new Date(formData.fechaVisita).toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</strong> en el horario de <strong>{formData.horaVisita}</strong>.
          </p>
          <p className="success-details">
            Te contactaremos al <strong>{formData.telefono}</strong> para confirmar la visita.
          </p>
          <button 
            className="btn-secondary"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                nombre: '',
                correo: '',
                telefono: '',
                descripcion: '',
                archivos: [],
                fechaVisita: '',
                horaVisita: '',
                direccion: '',
                comentarios: ''
              });
            }}
          >
            Realizar otra cotización
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quotation-container">
      <div className="quotation-intro">
        <h1>Solicita tu Cotización Personalizada</h1>
        <p className="intro-text">
          Completa el siguiente formulario y nuestro equipo técnico se pondrá en contacto contigo 
          para brindarte la mejor solución para tu proyecto de construcción o remodelación.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="quotation-form">
        <ContactForm 
          formData={formData} 
          onChange={handleChange} 
          errors={errors} 
        />
        
        <ProjectContext 
          formData={formData} 
          onChange={handleChange} 
          errors={errors} 
        />
        
        <VisitScheduler 
          formData={formData} 
          onChange={handleChange} 
          errors={errors} 
        />

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Enviar Solicitud de Cotización
          </button>
          <p className="privacy-note">
            Al enviar este formulario, aceptas que nos comuniquemos contigo para procesar tu cotización.
          </p>
        </div>
      </form>
    </div>
  );
};

export default QuotationForm;
