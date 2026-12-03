'use client'

import { Github, Linkedin, FileText, Mail, ArrowUpRight, Download, Briefcase } from 'lucide-react'

export default function Connect() {
  const connectLinks = [
    {
      icon: Briefcase,
      label: 'Fiverr',
      href: 'https://www.fiverr.com/sellers/khwajaidrees535/edit',
      isExternal: true,
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:khwajaidrees22@gmail.com',
    },
    {
      icon: FileText,
      label: 'Resume',
      href: '/Cv-latest-KMI.docx',
      download: 'Khawaja-Muhammad-Idrees-Resume.docx',
      isDownload: true,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/khawaja-idrees-227a0b330/',
      isExternal: true,
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/KhawajaIdrees',
      isExternal: true,
    },
  ]

  return (
    <section id="contact" className="section-shell">
      <div className="section-label mb-10">
        <span className="display-face text-[52px] leading-none text-text-secondary md:text-[64px] lg:text-[76px]">05</span>
        <div className="flex items-center gap-4 flex-1">
          <div className="h-px w-12 bg-border-light"></div>
          <h2 className="text-xs font-semibold tracking-widest whitespace-nowrap">LET&apos;S CONNECT</h2>
        </div>
      </div>

      <div className="grid gap-12 md:grid-cols-[.9fr_1.1fr] md:gap-14">
        <div id="connect" className="max-md:text-center">
          <h3 className="editorial-face mb-5 text-[38px] leading-tight md:text-[46px]">
            <span className="block">Have a project</span>
            <span className="block">or a question?</span>
            <span className="block text-text-secondary">Let&apos;s make it real.</span>
          </h3>
          <p className="mb-8 text-base leading-relaxed text-text-secondary md:text-lg">
            I&apos;m always open to new opportunities and exciting projects.
          </p>
        </div>

        <nav aria-label="Connect links" className="border-t border-border-light md:pt-2">
          {connectLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href || '#'}
                download={link.download}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 border-b border-border-light py-4 transition-smooth hover:bg-surface hover:px-2"
              >
                <Icon size={18} className="shrink-0 text-text-secondary transition-smooth group-hover:text-text-primary" strokeWidth={1.6} />
                <span className="display-face min-w-0 text-[27px] leading-none transition-smooth group-hover:text-text-primary md:text-[32px]">
                  {link.label}
                </span>
                {link.isDownload ? (
                  <Download size={15} className="ml-auto shrink-0 text-text-primary opacity-60" />
                ) : (
                  <ArrowUpRight size={16} className="ml-auto shrink-0 text-text-primary opacity-60 transition-smooth group-hover:-translate-y-1 group-hover:translate-x-1" />
                )}
              </a>
            )
          })}
        </nav>
      </div>
    </section>
  )
}
