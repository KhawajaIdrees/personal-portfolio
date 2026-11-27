'use client'

import { Github, Linkedin, FileText, Mail, ArrowRight, Download } from 'lucide-react'

export default function Connect() {
  const handleDownloadCV = () => {
    const cvContent = `
    KHAWAJA IDREES
    Frontend Developer & UI/UX Enthusiast
    
    EMAIL: khwajaidrees22@gmail.com
    PHONE: +92 312 4567890
    LOCATION: Based, Pakistan
    
    ═══════════════════════════════════════════════════════════
    EDUCATION
    ═══════════════════════════════════════════════════════════
    
    BS Information Technology
    
    ═══════════════════════════════════════════════════════════
    EXPERIENCE
    ═══════════════════════════════════════════════════════════
    
    2023 – Present
    Freelance Developer
    Self-employed
    
    2022 – 2023
    Frontend Developer
    Devate Technologies
    
    2021 – 2022
    Junior Frontend Developer
    WebWave Studios
    `
    
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(cvContent))
    element.setAttribute('download', 'Khawaja_Idrees_CV.txt')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const connectCards = [
    {
      icon: Github,
      label: 'GitHub',
      value: '',
      href: 'https://github.com/KhawajaIdrees',
      isExternal: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: '',
      href: 'https://www.linkedin.com/in/khawaja-idrees-227a0b330/',
      isExternal: true,
    },
    {
      icon: FileText,
      label: 'Resume',
      value: 'Download My Resume',
      onClick: handleDownloadCV,
      isDownload: true,
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'khwajaidrees22@gmail.com',
      href: 'mailto:khwajaidrees22@gmail.com',
    },
  ]

  return (
    <section id="connect" className="section-shell">
      <div className="grid items-center gap-12 max-md:text-center md:grid-cols-[.65fr_1.35fr]">
        <div>
          <div className="section-label mb-8">
            <span className="display-face text-[52px] leading-none text-text-secondary md:text-[64px] lg:text-[76px]">05</span>
            <div className="flex items-center gap-4 flex-1">
              <div className="h-px w-12 bg-border-light"></div>
              <h2 className="text-xs font-semibold tracking-widest whitespace-nowrap">LET&apos;S CONNECT</h2>
            </div>
          </div>
          <h2 className="editorial-face mb-5 text-[38px] leading-tight md:text-[46px]">
            Let&apos;s build something amazing together.
          </h2>
          <p className="text-base leading-relaxed text-text-secondary md:text-lg">
            I&apos;m always open to new opportunities and exciting projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          {connectCards.map((card, i) => {
            const Icon = card.icon
            
            return (
              <a
                key={i}
                href={card.href || '#'}
                onClick={card.onClick ? (e) => { e.preventDefault(); card.onClick?.() } : undefined}
                target={card.isExternal ? '_blank' : undefined}
                rel={card.isExternal ? 'noopener noreferrer' : undefined}
                className="min-h-[150px] border border-border-light p-6 transition-smooth hover:-translate-y-1 hover:bg-white/30 group"
              >
                <Icon size={26} className="mx-auto mb-5 md:mx-0" strokeWidth={1.5} />
                <p className="mb-2 text-xs font-bold tracking-widest text-text-secondary md:text-sm">{card.label}</p>
                {card.value && (
                  <p className="mb-4 text-xs leading-relaxed text-text-secondary md:text-sm">{card.value}</p>
                )}
                {card.isDownload ? (
                  <Download size={14} className="mx-auto text-text-primary opacity-60 md:mx-0" />
                ) : (
                  <ArrowRight size={14} className="mx-auto text-text-primary opacity-60 md:mx-0" />
                )}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
