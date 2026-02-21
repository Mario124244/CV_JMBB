# Estructura del Proyecto

Este proyecto está organizado siguiendo las mejores prácticas de Next.js y desarrollo moderno de aplicaciones React.

## 📁 Estructura de Carpetas

```
src/
├── app/                    # Rutas y layout principal (Next.js App Router)
│   ├── layout.tsx         # Layout raíz
│   └── page.tsx           # Página principal
├── components/            # Componentes reutilizables
│   ├── layout/            # Componentes de diseño (Header, Footer)
│   ├── sections/          # Secciones de página (Hero, About, Projects, etc.)
│   ├── ui/                # Componentes UI base (Button, Card, Input, etc.)
│   ├── theme-provider.tsx # Proveedor de temas
│   └── animated-section.tsx # Componente para secciones animadas
├── config/                # Archivos de configuración
│   └── constants.ts       # Constantes de la aplicación
├── hooks/                 # Custom React Hooks
│   ├── use-in-view.ts    # Hook para detectar ele mtos en viewport
│   ├── use-mobile.ts     # Hook para detectar dispositivos móviles
│   └── use-toast.ts      # Hook para notificaciones toast
├── lib/                   # Utilidades y funciones auxiliares
│   └── utils.ts          # Funciones de utilidad
├── styles/               # Estilos globales
│   └── globals.css       # CSS global
└── types/                # Tipos y interfaces TypeScript
    └── index.ts          # Tipos globales
```

## 🎯 Convenciones de Codificación

### Componentes
- Los componentes funcionales usan `export const ComponentName = () => {}` 
- Componentes en carpetas individuales cuando tienen estilos lokales
- Componentes reutilizables en `components/ui/`
- Componentes específicos de página en `components/sections/`

### Imports
Usar alias de ruta para imports más legibles:
```tsx
// ✅ Bien
import { Button } from '@/components/ui/button'
import { useInView } from '@/hooks/use-in-view'
import { SITE_NAME } from '@/config/constants'

// ❌ Evitar
import { Button } from '../../../../components/ui/button'
import { useInView } from '../../../hooks/use-in-view'
```

### Tipos
Mantener tipos en `src/types/` para mejor mantenimiento y reutilización.

## 🚀 Características

- ✨ **Next.js 16** - Framework React moderno
- 🎨 **UI Components** - Componentes de UI reutilizables con Radix UI
- 🌙 **Dark Mode** - Soporte para temas claros y oscuros
- 📱 **Responsive** - Diseño adaptable a todos los dispositivos
- ⚡ **Optimizaciones** - Image optimization, code splitting, etc.
- 🔤 **Tipado Fuerte** - TypeScript en todo el proyecto

## 📦 Dependencias Principales

- `next` - Framework React
- `react` & `react-dom` - Librería UI
- `@radix-ui/*` - Componentes accesibles
- `tailwindcss` - Utilidades CSS
- `next-themes` - Manejo de temas
- `lucide-react` - Iconos

## 🔧 Configuración

### Path Aliases
El proyecto usa aliases de rutas en `tsconfig.json`:
- `@/*` → `./src/*`
- `@/components` → `./src/components`
- `@/hooks` → `./src/hooks`
- `@/lib` → `./src/lib`
- `@/types` → `./src/types`
- `@/styles` → `./src/styles`

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Linting
npm run lint
```

## 📚 Recursos Útiles

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/docs)
