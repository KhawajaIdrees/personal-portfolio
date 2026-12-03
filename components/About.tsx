'use client'

import { useEffect, useRef, useState } from 'react'

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section-shell relative isolate pt-20 transition-all duration-700 ease-out md:pt-24 ${
        isVisible ? 'opacity-100 translate-y-0' : 'translate-y-10 opacity-0'
      }`}
    >
      <div className="section-label about-section-label relative z-10">
        <span className="display-face text-[52px] leading-none text-text-secondary md:text-[64px] lg:text-[76px]">01</span>
        <div className="flex items-center gap-4 flex-1">
          <div className="h-px w-12 bg-border-light"></div>
          <h2 className="text-xs font-semibold tracking-widest whitespace-nowrap">ABOUT ME</h2>
        </div>
      </div>

      <div className="relative z-10 grid items-stretch gap-8 md:grid-cols-[0.92fr_1.08fr] md:gap-10">
        <div
          className={`overflow-hidden border border-border-light bg-surface transition-all duration-700 delay-100 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="flex h-12 items-center gap-2 border-b border-border-light px-5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-xs text-text-secondary">profile.md</span>
          </div>
          <div className="space-y-5 px-5 py-7 font-mono text-[13px] leading-[1.9] md:px-7 md:text-[15px]">
            <p><span className="mr-3 text-text-secondary">&gt;</span>cat profile.md</p>
            <p><span className="mr-3 text-text-secondary">&gt;</span>Full-Stack Web Developer</p>
            <p><span className="mr-3 text-text-secondary">&gt;</span>Next.js, React, MERN, TypeScript, ASP.NET</p>
            <p><span className="mr-3 text-text-secondary">&gt;</span>PostgreSQL, SQL, Supabase, MongoDB</p>
            <p><span className="mr-3 text-text-secondary">&gt;</span>building an AI-powered HR induction portal for Bahria University</p>
            <p><span className="mr-3 text-text-secondary">&gt;</span>open to remote opportunities</p>
          </div>
        </div>

        <div
          className={`flex min-h-[320px] flex-col justify-between border-l border-border-light pl-6 transition-all duration-700 delay-200 ease-out md:pl-10 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="editorial-face max-w-2xl space-y-6 text-lg leading-[1.55] text-text-secondary md:text-[22px]">
            <p>
              <strong className="font-semibold text-text-primary">Full-stack developer</strong> specializing in
              Next.js, React, TypeScript, and ASP.NET. I build production-ready web applications
              with Supabase, PostgreSQL, Tailwind CSS, and modern deployment workflows.
            </p>
            <p>
              Currently building an{' '}
              <strong className="font-semibold text-text-primary">AI-powered HR induction portal for Bahria University</strong>,
              focused on automating candidate screening and onboarding while creating reliable,
              practical user experiences.
            </p>
            <p>
              <strong className="font-semibold text-text-primary">BS Information Technology student at Bahria University</strong>,
              continuously developing my skills in full-stack engineering, AI integrations, and
              cloud-ready applications.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-8">
            <div>
              <p className="text-text-secondary text-[52px] font-bold leading-none md:text-[64px]">5+</p>
              <p className="mt-3 text-[10px] font-semibold tracking-[0.24em] text-text-secondary">PROJECTS SHIPPED</p>
            </div>
            <div>
              <p className="text-text-secondary text-[52px] font-bold leading-none md:text-[64px]">10+</p>
              <p className="mt-3 text-[10px] font-semibold tracking-[0.24em] text-text-secondary">TECHNOLOGIES USED</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
