import { AnimatedSection } from "@/components/animated-section"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6">
      <div className="mx-auto max-w-3xl text-center">
        <AnimatedSection delay={200}>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Ing. Desarrollo de Software
          </p>
        </AnimatedSection>

        <AnimatedSection delay={400}>
          <h1 className="font-serif text-5xl font-light tracking-tight text-foreground md:text-7xl lg:text-8xl">
            <span className="block">Jesus Mario</span>
            <span className="block text-muted-foreground">Bazaldua Bustos</span>
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={600}>
          <div className="mx-auto mt-8 h-px w-16 bg-border" />
        </AnimatedSection>

        <AnimatedSection delay={800}>
          <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Estudiante de Ingenieria de Software (6to semestre) con experiencia en
            desarrollo front-end, back-end, bases de datos y automatizacion de
            procesos. Habilidades en programacion, resolucion de problemas y
            adaptacion a nuevas tecnologias.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={1000}>
          <a
            href="#about"
            className="mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Ver mas"
          >
            <span>Explorar</span>
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
