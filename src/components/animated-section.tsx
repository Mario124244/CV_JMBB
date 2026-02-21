"use client"

import { useInView } from "@/hooks/use-in-view"

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  animation?: "fade-in-up" | "fade-in" | "slide-in-left"
  id?: string
}

export function AnimatedSection({
  children,
  className = "",
  delay = 0,
  animation = "fade-in-up",
  id,
}: AnimatedSectionProps) {
  const { ref, isInView } = useInView()

  return (
    <div
      ref={ref}
      id={id}
      className={`${className} ${
        isInView ? `animate-${animation}` : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
