'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  const infoRows = [
    { label: 'EDUCATION', value: 'BS Information Technology' },
    { label: 'PROJECTS', value: '5+ completed' },
    { label: 'LOCATION', value: 'Based, Pakistan' },
  ]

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

      <div className="relative z-10 grid items-start gap-14 max-md:text-center md:grid-cols-[.72fr_1.28fr] md:gap-20">
        <div
          className={`mx-auto transition-all duration-700 delay-100 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h3 className="editorial-face mb-7 max-w-xl text-[32px] leading-[1.12] max-md:text-[28px] md:text-5xl">
            I&apos;m a passionate developer who loves <br className="hidden md:block" />
            turning ideas into <strong>real products.</strong>
          </h3>
          <p className="editorial-face mb-9 max-w-md text-xl leading-[1.35] text-text-secondary md:text-2xl">
            My stack includes React, Next.js, ASP.NET, and MERN, with MongoDB, Supabase, and SQL for building responsive web experiences.
          </p>
          <Image
            src="/about-sign.png"
            alt="Khawaja Idrees signature"
            width={190}
            height={78}
            className="about-signature mx-auto hidden h-auto w-[190px] object-contain object-left opacity-70 md:mx-0 md:block"
          />
        </div>

        <div
          className={`flex flex-col items-start pt-1 max-md:mx-auto max-md:items-center max-md:text-center transition-all duration-700 delay-200 ease-out md:border-l md:border-border-light md:pl-10 md:pt-2 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="w-full max-w-lg space-y-3">
            {infoRows.map((row, index) => {
              return (
                <div
                  key={row.label}
                  style={{ transitionDelay: isVisible ? `${300 + index * 120}ms` : '0ms' }}
                  className={`grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] items-center gap-x-8 py-2 text-left transition-all duration-500 ease-out sm:gap-x-16 ${
                    isVisible ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
                  }`}
                >
                  <p className="editorial-face shrink-0 text-xl leading-[1.35] text-text-secondary md:text-2xl">{row.label}</p>
                  <p className="text-right text-sm font-normal leading-relaxed md:text-base">{row.value}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

    </section>
  )
}
