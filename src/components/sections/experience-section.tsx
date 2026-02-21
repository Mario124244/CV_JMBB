import { AnimatedSection } from "@/components/animated-section"
import { Briefcase, Calendar, ArrowUpRight } from "lucide-react"

const tasks = [
  "Ejecute procesos ETL con SQL, Python y VBA optimizando el flujo de datos.",
  "Automatizacion de reportes y scripts en Python/VBA reduciendo tiempos de procesos satisfactoriamente.",
  "Desarrollo de herramienta en Excel conectada a Azure SQL permitiendo a ejecutivos descargar datos personalizados mediante vistas SQL y roles.",
  "Implementacion de autenticacion con credenciales directamente desde Excel.",
  "Creacion de dashboards y capacitacion a equipos en herramientas automatizadas.",
]

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-card px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            02
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-foreground md:text-4xl">
            Experiencia
          </h2>
          <div className="mt-4 h-px w-12 bg-foreground" />
        </AnimatedSection>

        <AnimatedSection delay={200} className="mt-16">
          <div className="rounded-lg border border-border bg-background p-8 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-foreground" />
                  <h3 className="font-serif text-xl text-foreground">
                    Analista de Datos
                  </h3>
                  <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-primary-foreground">
                    Practicas
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-4">
                  <p className="text-sm font-medium text-foreground">Bancrea</p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Sep 2024 - Actualidad</span>
                  </div>
                </div>
              </div>

              <a
                href="#"
                className="hidden items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground md:flex"
                aria-label="Ver mas sobre Bancrea"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 h-px w-full bg-border" />

            <ul className="mt-8 flex flex-col gap-4">
              {tasks.map((task, i) => (
                <AnimatedSection key={i} delay={300 + i * 100} animation="slide-in-left">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-foreground" />
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {task}
                    </p>
                  </li>
                </AnimatedSection>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
