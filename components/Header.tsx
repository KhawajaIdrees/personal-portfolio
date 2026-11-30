'use client'

import { useState } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
  ]

  return (
    <header className="absolute left-[var(--rail)] right-0 top-0 z-40 bg-cream max-[900px]:left-0">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 px-8 py-5 max-[900px]:flex max-[900px]:items-center max-[900px]:justify-between max-[900px]:px-5 max-[900px]:py-3 lg:px-12">
        <a
          href="mailto:khwajaidrees22@gmail.com"
          className="flex items-center gap-2 whitespace-nowrap rounded-[3px] border border-border-light px-4 py-3 text-sm font-bold text-text-primary transition-smooth hover:border-text-primary max-[900px]:hidden"
        >
          <Mail size={17} strokeWidth={2} />
          <span>khwajaidrees22@gmail.com</span>
        </a>

        <nav className="flex items-center justify-self-center gap-3 text-sm uppercase text-text-secondary max-[900px]:hidden xl:gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="nav-pill display-face inline-flex min-h-[54px] items-center whitespace-nowrap rounded-[3px] border border-border-light px-5 py-3 text-[18px] font-normal leading-none tracking-[0.08em] text-text-primary transition-smooth hover:border-text-primary xl:min-h-[60px] xl:px-6 xl:py-4 xl:text-[20px]"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => scrollToSection('contact')}
          className="contact-nav-button display-face whitespace-nowrap rounded-[3px] border border-text-primary bg-text-primary px-8 py-3 text-[18px] font-normal leading-none tracking-[0.08em] text-cream transition-smooth max-[900px]:hidden xl:px-9 xl:py-4 xl:text-[20px]"
        >
          <span className="contact-label text-cream transition-smooth">CONTACT</span>
        </button>

        <div className="ml-auto hidden items-center gap-2 max-[900px]:flex">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center text-text-primary transition-smooth"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="absolute right-5 top-[68px] hidden w-[calc(100%-40px)] max-w-[280px] border border-border-light bg-cream p-2 shadow-lg max-[900px]:block">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="display-face block w-full border-b border-border-light px-4 py-3 text-left text-[18px] font-normal leading-none text-text-primary last:border-b-0"
            >
              {item.label}
            </button>
          ))}
          <a
            href="mailto:khwajaidrees22@gmail.com"
            onClick={() => setIsMenuOpen(false)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-[3px] border border-border-light bg-surface px-3 py-3 text-sm font-bold text-text-primary transition-smooth hover:border-text-primary"
          >
            <Mail size={17} aria-hidden="true" />
            EMAIL ME
          </a>
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="mt-2 flex w-full items-center justify-center bg-text-primary px-4 py-3 text-sm font-bold text-cream"
          >
            CONTACT
          </button>
        </nav>
      )}
    </header>
  )
}
