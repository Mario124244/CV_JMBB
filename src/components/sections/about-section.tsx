import { AnimatedSection } from "@/components/animated-section"
import { GraduationCap, Calendar } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            01
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-foreground md:text-4xl">
            Sobre mi
          </h2>
          <div className="mt-4 h-px w-12 bg-foreground" />
        </AnimatedSection>

        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <AnimatedSection delay={200}>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Soy estudiante de Ingenieria en Desarrollo de Software en la
              Universidad Autonoma de Nuevo Leon, actualmente en el 7mo semestre.
              Mi enfoque se centra en el desarrollo web full-stack, la
              automatizacion de procesos y el analisis de datos.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Cuento con experiencia practica en tecnologias modernas tanto de
              front-end como de back-end, y tengo especial interes en crear
              soluciones eficientes que optimicen flujos de trabajo y mejoren la
              experiencia del usuario.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="rounded-lg border border-border bg-card p-8">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-foreground" />
                <h3 className="text-sm font-medium text-foreground">Educacion</h3>
              </div>
              <div className="mt-6">
                <p className="font-serif text-lg text-foreground">
                  Ingenieria en Desarrollo de Software
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Universidad Autonoma de Nuevo Leon
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>2021 / Activo</span>
                  <span className="ml-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    6to Semestre
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
