# Construcciones Trujillo y Acabados S.A.S. - Sitio Web Corporativo

Aplicación web moderna desarrollada con React + Vite que incluye landing page profesional y sistema de cotización digital para proyectos de construcción y remodelación.

## 🎨 Características

- **Landing Page Profesional:**
  - Hero section con llamado a la acción prominente
  - Sección de servicios con 6 categorías
  - Ventajas competitivas destacadas
  - Timeline del proceso de trabajo
  - Diseño moderno con animaciones fluidas

- **Formulario de Cotización en 3 secciones:**
  1. **Datos de Contacto**: Recopilación de información básica del cliente
  2. **Contexto del Proyecto**: Descripción detallada con carga de archivos multimedia
  3. **Agendamiento**: Selección de fecha y hora para visita técnica

- **Diseño profesional** siguiendo la identidad de marca:
  - Paleta de colores corporativa (dorado #D1A500, negro carbón #0B2C2C)
  - Tipografía Poppins (títulos) y Lato (textos)
  - Interfaz responsive y moderna
  - Navegación con React Router

- **Validación completa** de formularios
- **Carga de archivos** multimedia (imágenes y videos)
- **Confirmación visual** al enviar la solicitud

## 🚀 Inicio Rápido

### Instalación

Las dependencias ya están instaladas. Si necesitas reinstalarlas:

```bash
npm install
```

### Desarrollo

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:5173/**

### Build para Producción

```bash
npm run build
```

Los archivos de producción se generarán en la carpeta `dist/`.

## 📁 Estructura del Proyecto

```
GI/
├── assets/
│   ├── LOGO-HORIZONTAL.png      # Logo corporativo horizontal
│   └── LOGO-VERTICAL.png        # Logo corporativo vertical
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Componente del encabezado con navegación
│   │   ├── Header.css
│   │   ├── LandingPage.jsx      # Página principal (homepage)
│   │   ├── LandingPage.css
│   │   ├── ContactForm.jsx      # Sección 1: Datos de contacto
│   │   ├── ContactForm.css
│   │   ├── ProjectContext.jsx   # Sección 2: Contexto del proyecto
│   │   ├── ProjectContext.css
│   │   ├── VisitScheduler.jsx   # Sección 3: Agendamiento
│   │   ├── VisitScheduler.css
│   │   ├── QuotationForm.jsx    # Contenedor principal del formulario
│   │   └── QuotationForm.css
│   ├── App.jsx                  # Componente raíz
│   ├── App.css
│   ├── index.css                # Estilos globales y variables CSS
│   └── main.jsx                 # Punto de entrada
├── index.html
└── package.json
```

## 🎨 Paleta de Colores

| Color | Código HEX | Uso |
|-------|-----------|-----|
| Dorado principal | `#D1A500` | Color de acento, botones, detalles |
| Gris claro | `#D3D3D3` | Fondos secundarios, bordes |
| Negro carbón | `#0B2C2C` | Texto principal, header, footer |
| Dorado oscuro | `#B68A00` | Hover, sombras |
| Blanco humo | `#F5F5F5` | Fondo base |

## 📝 Funcionalidades del Formulario

### Sección 1: Datos de Contacto
- Nombre completo (requerido)
- Correo electrónico (requerido, con validación)
- Número de teléfono (requerido, validación de 10 dígitos)

### Sección 2: Contexto del Proyecto
- Descripción detallada (mínimo 20 caracteres)
- Carga múltiple de archivos (imágenes y videos)
- Vista previa de archivos cargados
- Opción para eliminar archivos

### Sección 3: Agendamiento de Visita Técnica
- Selector de fecha (próximos 14 días, excluyendo domingos)
- Selección de horario (4 franjas disponibles)
- Dirección del proyecto (requerido)
- Comentarios adicionales (opcional)

## ✅ Validaciones Implementadas

- ✓ Campos obligatorios
- ✓ Formato de email válido
- ✓ Teléfono de 10 dígitos
- ✓ Descripción mínima de 20 caracteres
- ✓ Selección de fecha y hora
- ✓ Mensajes de error descriptivos
- ✓ Scroll automático al primer error

## 🔄 Próximos Pasos (Integración Backend)

Actualmente el formulario muestra los datos en la consola. Para conectar con un backend:

1. Descomentar y configurar la llamada API en `QuotationForm.jsx`:
```javascript
fetch('/api/cotizacion', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(formData)
})
```

2. Implementar el endpoint backend para:
   - Recibir los datos del formulario
   - Almacenar archivos multimedia
   - Enviar emails de confirmación
   - Registrar la cita en el sistema

## 📱 Responsive Design

La aplicación es completamente responsive y se adapta a:
- 📱 Móviles (< 480px)
- 📱 Tablets (481px - 768px)
- 💻 Desktop (> 768px)

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **React Router DOM** - Navegación entre páginas
- **Vite** - Build tool y dev server
- **CSS3** - Estilos y animaciones
- **Google Fonts** - Poppins & Lato

## 🔗 Rutas de Navegación

- `/` - Landing page (página principal)
- `/cotizacion` - Formulario de cotización

## 📄 Licencia

© 2024 Construcciones Trujillo y Acabados S.A.S. - Todos los derechos reservados

---

Desarrollado con ❤️ para Construcciones Trujillo y Acabados S.A.S.
