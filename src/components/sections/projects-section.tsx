import { AnimatedSection } from "@/components/animated-section"
import { ArrowUpRight, Code2, Globe, BookOpen } from "lucide-react"

const projects = [
  {
    icon: Globe,
    title: "Sistema de Reservacion - Biblioteca",
    description:
      "Desarrolle desde cero la maquetacion y documentacion de una pagina web enfocada en un sistema de reservacion para la biblioteca de la facultad.",
    tags: ["HTML", "CSS", "JavaScript", "Documentacion"],
  },
  {
    icon: Code2,
    title: "Red Social Basica",
    description:
      "Desarrolle una red social basica, implementando el uso de APIs para mejorar la funcionalidad y la experiencia del usuario.",
    tags: ["APIs", "JavaScript", "Front-end"],
  },
  {
    icon: BookOpen,
    title: "Guia de Estudio Front-end",
    description:
      "Cree una pagina web de guia de estudio que presenta temas relevantes para aprender desarrollo front-end, proporcionando una valiosa herramienta de aprendizaje para otros estudiantes.",
    tags: ["HTML", "CSS", "Educacion"],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-card px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            04
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-foreground md:text-4xl">
            Proyectos
          </h2>
          <div className="mt-4 h-px w-12 bg-foreground" />
        </AnimatedSection>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {projects.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 150}>
              <div className="group relative flex h-full flex-col rounded-lg border border-border bg-background p-6 transition-all duration-500 hover:border-foreground/20 hover:shadow-lg hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <project.icon className="h-5 w-5 text-foreground" />
                  <a
                    href="https://github.com/Mario124244"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors group-hover:text-foreground"
                    aria-label={`Ver proyecto ${project.title} en GitHub`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
                <h3 className="mt-4 font-serif text-lg text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={600} className="mt-12 text-center">
          <a
            href="https://github.com/Mario124244"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-xs uppercase tracking-widest text-muted-foreground transition-all duration-300 hover:border-foreground/30 hover:text-foreground"
          >
            Ver todos en GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
