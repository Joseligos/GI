import React from 'react';
import './VisitScheduler.css';

const VisitScheduler = ({ formData, onChange, errors }) => {
  // Generar fechas disponibles (próximos 14 días, excluyendo domingos)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 21; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Excluir domingos (0 = domingo)
      if (date.getDay() !== 0) {
        dates.push(date);
      }
      
      if (dates.length >= 14) break;
    }
    
    return dates;
  };

  const formatDate = (date) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-ES', options);
  };

  const formatDateValue = (date) => {
    return date.toISOString().split('T')[0];
  };

  const availableDates = generateAvailableDates();
  
  const timeSlots = [
    '08:00 - 10:00',
    '10:00 - 12:00',
    '14:00 - 16:00',
    '16:00 - 18:00'
  ];

  return (
    <div className="form-section">
      <div className="section-header">
        <span className="section-number">03</span>
        <h2>Agendamiento de Visita Técnica</h2>
      </div>
      <p className="section-description">
        Selecciona la fecha y hora para recibir la visita de nuestro equipo técnico
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="fechaVisita">
            Fecha de la visita <span className="required">*</span>
          </label>
          <select
            id="fechaVisita"
            name="fechaVisita"
            value={formData.fechaVisita}
            onChange={onChange}
            className={errors.fechaVisita ? 'input-error' : ''}
          >
            <option value="">Selecciona una fecha</option>
            {availableDates.map((date, index) => (
              <option key={index} value={formatDateValue(date)}>
                {formatDate(date)}
              </option>
            ))}
          </select>
          {errors.fechaVisita && <span className="error-message">{errors.fechaVisita}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="horaVisita">
            Horario preferido <span className="required">*</span>
          </label>
          <div className="time-slots">
            {timeSlots.map((slot, index) => (
              <label key={index} className="time-slot">
                <input
                  type="radio"
                  name="horaVisita"
                  value={slot}
                  checked={formData.horaVisita === slot}
                  onChange={onChange}
                />
                <span className="time-slot-label">{slot}</span>
              </label>
            ))}
          </div>
          {errors.horaVisita && <span className="error-message">{errors.horaVisita}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="direccion">
            Dirección del proyecto <span className="required">*</span>
          </label>
          <input
            type="text"
            id="direccion"
            name="direccion"
            value={formData.direccion}
            onChange={onChange}
            placeholder="Calle 123 #45-67, Barrio, Ciudad"
            className={errors.direccion ? 'input-error' : ''}
          />
          {errors.direccion && <span className="error-message">{errors.direccion}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="comentarios">
            Comentarios adicionales (opcional)
          </label>
          <textarea
            id="comentarios"
            name="comentarios"
            value={formData.comentarios}
            onChange={onChange}
            placeholder="¿Hay algún detalle que debamos conocer? Acceso especial, horarios específicos, etc."
            rows="4"
          />
        </div>
      </div>
    </div>
  );
};

export default VisitScheduler;
