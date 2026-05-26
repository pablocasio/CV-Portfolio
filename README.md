# Portafolio Mission Control — Pablo Albino Casio

Portafolio web profesional construido con **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React** y **Docker**.

Esta versión no usa una plantilla visual predeterminada. El diseño fue personalizado como un **centro de mando digital**: panel de identidad, navegación por nodos, telemetría de lectura, fondo de señales, radar de competencias y cápsulas de evidencia técnica.

## Ejecutar en local

```bash
npm install
npm run dev
```

Abrir: `http://localhost:3000`

## Ejecutar con Docker

```bash
docker compose up --build
```

## Editar el CV

Todo el contenido profesional está desacoplado en:

```txt
src/data/cvData.json
```

Desde ese archivo puedes cambiar:

- Datos personales.
- Redes sociales.
- Métricas destacadas.
- Skills.
- Secciones profesionales.
- Proyectos, laboratorios, guías y documentación.
- 50 bloques documentales simulados.

## Componentes personalizados principales

```txt
src/components/mission/
├── MissionControl.tsx        # Layout principal tipo centro de mando
├── IdentityDock.tsx          # Panel lateral fijo con foto, redes y navegación
├── HeroManifest.tsx          # Hero técnico con terminal y métricas
├── CapabilityRadar.tsx       # Radar visual de competencias
├── KnowledgeArchive.tsx      # Archivo modular de áreas y hojas técnicas
├── EvidenceCapsule.tsx       # Cápsulas expandibles de proyectos
├── SignalBackdrop.tsx        # Fondo animado con señales y grilla
├── TelemetryRail.tsx         # Indicador vertical de lectura
└── ModeOrb.tsx               # Botón de modo claro/oscuro
```

## Nota importante sobre GitHub

En `src/data/cvData.json` el enlace de GitHub está configurado como `https://github.com/dashboard` porque fue el enlace proporcionado. Antes de presentar el trabajo, conviene reemplazarlo por el perfil público real, por ejemplo:

```txt
https://github.com/usuario
```

## Producción

```bash
npm run build
npm run start
```

## Estructura base

```txt
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── mission/
│   └── ThemeProvider.tsx
├── data/
│   └── cvData.json
├── hooks/
│   ├── useScrollTelemetry.ts
│   └── useSectionTelemetry.ts
├── lib/
│   └── data.ts
└── types/
    └── cv.ts
```

## Cambiar foto, nombre, facultad, universidad y logo

Todos los datos del panel izquierdo se editan en:

```txt
src/data/cvData.json
```

En el bloque `personal` puedes cambiar:

```json
{
  "name": "Pablo Albino Casio",
  "faculty": "Facultad de Ingeniería de Sistemas e Informática",
  "university": "UNHEVAL",
  "universityLogo": "/university-logo.png",
  "avatar": "/avatar.jpg"
}
```

Para cambiar la foto, coloca una imagen nueva en `public/` y cambia `avatar`. Ejemplo: si guardas `public/mi-foto.png`, escribe `"avatar": "/mi-foto.png"`.

Para cambiar el logo de la universidad, coloca el logo en `public/` y cambia `universityLogo`. Ejemplo: `"universityLogo": "/logo-universidad.png"`.

La foto ahora usa `object-contain`, así que se verá completa, centrada y sin recortarse dentro del cuadro de identidad.
