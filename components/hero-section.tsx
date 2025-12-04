"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(100,220,200,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(100,220,200,0.04)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] glow-effect" />
      <div
        className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] glow-effect"
        style={{ animationDelay: "2s" }}
      />

      <div className="absolute top-20 right-20 w-2 h-2 bg-primary rounded-full float-animation opacity-60" />
      <div
        className="absolute top-40 left-32 w-1.5 h-1.5 bg-primary/80 rounded-full float-animation opacity-40"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute bottom-32 right-40 w-1 h-1 bg-primary/60 rounded-full float-animation opacity-50"
        style={{ animationDelay: "3s" }}
      />

      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-secondary/60 border border-primary/20 mb-8 backdrop-blur-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          <span className="text-sm text-foreground/80 font-medium">Available for projects</span>
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-balance tracking-tight">
          <span className="text-foreground">Hey, I'm </span>
          <span className="text-shimmer">OM</span>
        </h1>

        <p className="text-2xl md:text-3xl text-muted-foreground mb-3">
          aka <span className="text-foreground font-semibold">slayerxd</span>
        </p>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Full Stack Developer crafting innovative solutions with PHP, Python & Node.js
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="touch-target inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 active:scale-[0.98] transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
          >
            Get in touch
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#about"
            className="touch-target inline-flex items-center gap-2 px-8 py-4 bg-secondary/80 text-secondary-foreground rounded-xl font-semibold hover:bg-secondary active:scale-[0.98] transition-all border border-border"
          >
            Learn more
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-muted-foreground">
        <span className="text-xs uppercase tracking-[0.2em] font-medium">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-2.5 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
