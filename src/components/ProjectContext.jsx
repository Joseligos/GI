import React, { useState } from 'react';
import './ProjectContext.css';

const ProjectContext = ({ formData, onChange, errors }) => {
  const [previewFiles, setPreviewFiles] = useState([]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      type: file.type
    }));
    
    setPreviewFiles([...previewFiles, ...newPreviews]);
    onChange(e);
  };

  const removeFile = (index) => {
    const newPreviews = previewFiles.filter((_, i) => i !== index);
    setPreviewFiles(newPreviews);
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <span className="section-number">02</span>
        <h2>Contexto del Proyecto</h2>
      </div>
      <p className="section-description">
        Cuéntanos sobre tu proyecto y comparte fotos o videos de referencia
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="descripcion">
            Descripción del proyecto <span className="required">*</span>
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={onChange}
            placeholder="Describe brevemente la obra o remodelación que deseas realizar. Incluye detalles sobre el espacio, tus expectativas y cualquier requisito especial..."
            rows="6"
            className={errors.descripcion ? 'input-error' : ''}
          />
          {errors.descripcion && <span className="error-message">{errors.descripcion}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="archivos">
            Fotografías y/o videos de referencia
          </label>
          <div className="file-upload-container">
            <input
              type="file"
              id="archivos"
              name="archivos"
              onChange={handleFileChange}
              multiple
              accept="image/*,video/*"
              className="file-input"
            />
            <label htmlFor="archivos" className="file-upload-label">
              <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className="upload-text">
                <strong>Click para seleccionar archivos</strong> o arrastra aquí
              </span>
              <span className="upload-hint">PNG, JPG, MP4 (máx. 10MB por archivo)</span>
            </label>
          </div>

          {previewFiles.length > 0 && (
            <div className="file-previews">
              {previewFiles.map((file, index) => (
                <div key={index} className="file-preview-item">
                  {file.type.startsWith('image/') ? (
                    <img src={file.url} alt={file.name} className="preview-image" />
                  ) : (
                    <div className="preview-video-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  )}
                  <span className="preview-name">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="remove-file-btn"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectContext;
