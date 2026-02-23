# Arquitectura de carpetas (MVP) – Clinicadent

## Stack
- React
- JavaScript
- Tailwind CSS
- Vite
- pnpm

## Estructura propuesta

```txt
clinicadent/
├─ public/
│  ├─ favicon.ico
│  └─ images/
├─ src/
│  ├─ app/
│  │  ├─ main.jsx
│  │  ├─ App.jsx
│  │  ├─ router.jsx
│  │  └─ providers/
│  ├─ pages/
│  │  ├─ HomePage.jsx
│  │  ├─ BookingPage.jsx
│  │  └─ NotFoundPage.jsx
│  ├─ features/
│  │  └─ booking/
│  │     ├─ components/
│  │     ├─ hooks/
│  │     ├─ utils/
│  │     └─ booking.schema.js
│  ├─ components/
│  │  ├─ layout/       (Navbar, Footer)
│  │  ├─ sections/     (Hero, Servicios, FAQ, Contacto)
│  │  └─ ui/           (Button, Input, Card, Modal)
│  ├─ data/            (services.json, doctors.json, schedules.mock.json)
│  ├─ lib/             (whatsapp.js, mailto.js, constants.js)
│  ├─ assets/          (icons, logos)
│  ├─ styles/
│  │  └─ index.css
│  └─ hooks/           (hooks globales reutilizables)
├─ .env.example
├─ index.html
├─ package.json
├─ pnpm-lock.yaml
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
└─ eslint.config.js
```

## Criterio de organización
- `pages`: composición de pantallas/rutas.
- `features`: lógica por dominio (agendamiento).
- `components`: UI reutilizable transversal.
- `data`: mock data y catálogos temporales.
- `lib`: utilidades y adaptadores externos (`wa.me`, `mailto`).
