'use client'

import { Github, Linkedin, FileText, Mail, ArrowUpRight, Download, Briefcase } from 'lucide-react'
import { useState } from 'react'

export default function Connect() {
  const [caughtCount, setCaughtCount] = useState(0)
  const [thiefIndex, setThiefIndex] = useState(2)
  const [gameMessage, setGameMessage] = useState('Find the thief and click them.')
  const lootItems = ['💎', '💻', '📦', '🎒', '🧢']
  const gameComplete = caughtCount === 3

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
      href: '/Khawaja-Muhammad-Idrees-Resume.pdf',
      download: 'Khawaja-Muhammad-Idrees-Resume.pdf',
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
          <p className="mb-4 text-base leading-relaxed text-text-secondary md:text-lg">
            I&apos;m always open to new opportunities and exciting projects.
          </p>
          <p className="text-sm leading-relaxed text-text-secondary md:text-base">
            Got a half-formed idea? Perfect. That&apos;s where the best work begins.
          </p>

          <div className="mt-8 border-t border-border-light pt-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-text-secondary">PIXEL PURSUIT</p>
              <p className="font-mono text-[11px] text-text-secondary" aria-live="polite">
                {caughtCount}/3 caught
              </p>
            </div>
            <p className="mt-2 text-sm text-text-secondary">Catch the thief three times. Keep the loot safe.</p>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {lootItems.map((item, index) => {
                const isThief = index === thiefIndex
                return (
                  <button
                    key={item}
                    type="button"
                    aria-label={isThief ? 'Catch the thief' : 'Check this item'}
                    disabled={gameComplete}
                    onClick={() => {
                      if (gameComplete) return
                      if (!isThief) {
                        setGameMessage('Just loot. Keep looking!')
                        return
                      }

                      const nextCount = caughtCount + 1
                      setCaughtCount(nextCount)
                      if (nextCount === 3) {
                        setGameMessage('Caught! Loot recovered. No pixels harmed.')
                      } else {
                        setThiefIndex((current) => (current + 2) % lootItems.length)
                        setGameMessage('Caught! They slipped away—find them again.')
                      }
                    }}
                    className="grid aspect-square place-items-center border border-border-light text-xl transition-smooth hover:-translate-y-1 hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary disabled:cursor-default disabled:hover:translate-y-0"
                  >
                    {isThief ? (gameComplete ? '😅' : '🥷') : item}
                  </button>
                )
              })}
            </div>

            <div className="mt-3 flex min-h-7 items-center justify-between gap-3">
              <p className="text-xs text-text-secondary" aria-live="polite">
                {gameMessage}
              </p>
              {gameComplete && (
                <button
                  type="button"
                  onClick={() => {
                    setCaughtCount(0)
                    setThiefIndex((current) => (current + 1) % lootItems.length)
                    setGameMessage('Find the thief and click them.')
                  }}
                  className="text-[10px] font-bold tracking-widest text-text-primary transition-smooth hover:opacity-70"
                >
                  PLAY AGAIN
                </button>
              )}
            </div>
          </div>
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
