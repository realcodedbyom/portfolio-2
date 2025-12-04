"use client"

import { useEffect, useRef, useState } from "react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 border-t border-border relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[200px_1fr] gap-12 lg:gap-24">
          {/* Left column - Section label */}
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
              <div className="w-12 h-px bg-primary lg:w-px lg:h-12" />
              <h2 className="text-sm font-medium uppercase tracking-widest text-muted-foreground">About</h2>
            </div>
          </div>

          {/* Right column - Content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground">
              My name is <span className="text-shimmer font-bold">OM</span>, and I am a versatile developer with
              expertise in <span className="text-primary font-semibold">PHP</span>,{" "}
              <span className="text-primary font-semibold">Python</span>, and{" "}
              <span className="text-primary font-semibold">Node.js</span>.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I have a strong passion for crafting innovative solutions and delving into new technologies. Constantly
              striving to push the boundaries of what is possible, I am dedicated to delivering cutting-edge
              developments and excellence in every project I undertake.
            </p>

            <div className="pt-6 flex flex-wrap gap-3">
              {["Backend Systems", "Frontend Design", "Data Analysis", "API Development"].map((tag, i) => (
                <span
                  key={tag}
                  className="touch-target px-5 py-2.5 bg-secondary/80 rounded-xl text-sm font-medium text-secondary-foreground border border-border hover:border-primary/30 hover:bg-secondary active:scale-95 transition-all cursor-default"
                  style={{ transitionDelay: `${i * 100 + 400}ms` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
