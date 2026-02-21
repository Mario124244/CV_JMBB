"use client"

import { AnimatedSection } from "@/components/animated-section"
import { useInView } from "@/hooks/use-in-view"

const skillGroups = [
  {
    title: "Front-end",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "Bootstrap", level: 75 },
      { name: "jQuery", level: 70 },
      { name: "AJAX", level: 70 },
    ],
  },
  {
    title: "Back-end & DB",
    skills: [
      { name: "C#", level: 75 },
      { name: ".NET / MVC", level: 70 },
      { name: "SQL", level: 85 },
      { name: "Python", level: 75 },
      { name: "VBA", level: 80 },
    ],
  },
  {
    title: "Herramientas",
    skills: [
      { name: "Git", level: 80 },
      { name: "Excel", level: 90 },
      { name: "Power BI", level: 75 },
      { name: "Azure SQL", level: 65 },
    ],
  },
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const { ref, isInView } = useInView()

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground tabular-nums">{level}%</span>
      </div>
      <div className="h-1 w-full rounded-full bg-secondary overflow-hidden">
        <div
          className={`h-full rounded-full bg-foreground transition-all duration-1000 ease-out ${
            isInView ? "" : "!w-0"
          }`}
          style={{
            width: isInView ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            03
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-foreground md:text-4xl">
            Habilidades
          </h2>
          <div className="mt-4 h-px w-12 bg-foreground" />
        </AnimatedSection>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <AnimatedSection key={group.title} delay={groupIndex * 200}>
              <div className="rounded-lg border border-border bg-card p-6">
                <h3 className="mb-6 text-xs uppercase tracking-widest text-muted-foreground">
                  {group.title}
                </h3>
                <div className="flex flex-col gap-5">
                  {group.skills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={groupIndex * 200 + i * 100}
                    />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
