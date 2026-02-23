# Propuesta UI/UX – Sitio corporativo Clinicadent (Frontend)

## 1) Concepto de marca
- Imagen deseada: clínica moderna, cercana y confiable.
- Estilo visual: limpio, con espacios amplios y enfoque en claridad.
- Recurso visual recomendado: fotografías reales del equipo y pacientes (si están autorizadas).
- Tono de comunicación: profesional, humano y fácil de entender.

## 2) Paleta de colores sugerida
- Color principal (acciones/CTA): `#0EA5A4` (turquesa clínico).
- Color secundario (confianza/institucional): `#1E3A8A` (azul).
- Fondo base claro: `#F8FAFC`.
- Blanco para tarjetas y bloques: `#FFFFFF`.
- Color de acento: `#F59E0B` (destacados puntuales).
- Texto principal: `#0F172A`.
- Texto secundario: `#334155`.

## 3) Estructura de la página
- **Hero**: propuesta de valor + CTA principal “Agendar hora”.
- **Servicios destacados**: implantología, ortodoncia, limpieza, estética, etc.
- **Sobre la clínica**: equipo, experiencia, certificaciones.
- **Testimonios**: reseñas de pacientes y, si aplica, antes/después.
- **Convenios y pagos**: medios de pago, seguros/convenios.
- **FAQ**: dudas frecuentes sobre tratamientos, tiempos y primera visita.
- **Contacto**: mapa, horarios, WhatsApp, teléfono y formulario.

## 4) Módulo de agendamiento (solo frontend)
- Formulario con campos:
  - Nombre
  - Teléfono
  - Email
  - Servicio/tratamiento
  - Profesional (opcional)
  - Fecha y hora
  - Mensaje adicional
- Flujo recomendado (3 pasos):
  1. Elegir tratamiento
  2. Elegir fecha/hora
  3. Confirmar datos
- Sin backend por ahora:
  - Opción 1: botón a WhatsApp con mensaje prellenado.
  - Opción 2: `mailto:` a correo de recepción.
- Estado final:
  - Pantalla de confirmación visual
  - Resumen de datos ingresados

## 5) Lineamientos UX clave
- Diseño **mobile-first**.
- CTA “Agendar hora” visible en navbar y repetido en secciones clave.
- Accesibilidad: contraste adecuado, tipografía legible y botones cómodos.
- Rendimiento: imágenes optimizadas y animaciones livianas.

## 6) Siguiente paso recomendado
- Crear wireframe por secciones.
- Definir librería de componentes UI (botones, cards, formulario, navbar, footer).
- Pasar a maqueta frontend con estructura lista para conectar backend en el futuro.
