/**
 * Tipos globales y comunes de la aplicación
 */

// Tipo para los elementos de navegación
export interface NavItem {
  label: string
  href: string
  icon?: React.ReactNode
  badge?: string
}

// Tipo para los elementos de experiencia
export interface ExperienceItem {
  title: string
  company: string
  period: string
  description: string
  technologies?: string[]
}

// Tipo para los elementos de habilidades
export interface Skill {
  name: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  category: string
  icon?: React.ReactNode
}

// Tipo para los proyectos
export interface Project {
  id: string
  title: string
  description: string
  image?: string
  link?: string
  github?: string
  technologies: string[]
}

// Tipo para respuestas de API
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Tipo para mensajes de texto
export interface TextContent {
  title: string
  subtitle?: string
  description?: string
  content?: string
}
