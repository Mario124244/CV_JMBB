import { AnimatedSection } from "@/components/animated-section"
import { Mail, Phone, Github, Linkedin, ArrowUpRight } from "lucide-react"

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "mariobazaldua62@gmail.com",
    href: "mailto:mariobazaldua62@gmail.com",
  },
  {
    icon: Phone,
    label: "Telefono",
    value: "814 073 9831",
    href: "tel:8140739831",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Mario124244",
    href: "https://github.com/Mario124244",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "jmbb2004",
    href: "https://www.linkedin.com/in/jmbb2004",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            05
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-foreground md:text-4xl">
            Contacto
          </h2>
          <div className="mt-4 h-px w-12 bg-foreground" />
        </AnimatedSection>

        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <AnimatedSection delay={200}>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Estoy abierto a nuevas oportunidades y colaboraciones. Si tienes un
              proyecto en mente o simplemente quieres conectar, no dudes en
              contactarme.
            </p>
            <a
              href="mailto:mariobazaldua62@gmail.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-xs font-medium uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:opacity-90 hover:scale-105"
            >
              Enviar mensaje
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </AnimatedSection>

          <div className="flex flex-col gap-4">
            {contactLinks.map((link, i) => (
              <AnimatedSection key={link.label} delay={300 + i * 100} animation="slide-in-left">
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-all duration-300 hover:border-foreground/20 hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <link.icon className="h-4 w-4 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      {link.label}
                    </p>
                    <p className="mt-0.5 text-sm text-foreground">{link.value}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
