/**
 * Constantes de configuración de la aplicación
 */

// Información del sitio
export const SITE_NAME = 'Jesus Mario Bazaldua Bustos'
export const SITE_TITLE = 'Ing. Desarrollo de Software'
export const SITE_DESCRIPTION = 'Estudiante de Ingenieria en Desarrollo de Software con experiencia en desarrollo front-end, back-end, bases de datos y automatizacion de procesos.'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ejemplo.com'

// Redes sociales
export const SOCIAL_LINKS = {
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  email: 'contact@example.com',
}

// Navegación
export const NAV_ITEMS = [
  { label: 'Inicio', href: '#' },
  { label: 'Acerca de', href: '#about' },
  { label: 'Experiencia', href: '#experience' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
]
