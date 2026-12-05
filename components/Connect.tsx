'use client'

import { Github, Linkedin, FileText, Mail, ArrowUpRight, Download } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'

const FiverrIcon = ({
  size = 18,
  className,
}: {
  size?: number
  className?: string
  strokeWidth?: number
}) => (
  <svg
    aria-hidden="true"
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="12" fill="var(--ink)" />
    <path
      d="M5.8 9.2h12.4V12H18v7h-3.9v-7h-3.3v7H7.2v-7H5.8V9.2zm1.4 0V8.7C7.2 6.3 8.7 5 11 5h3.2v2.8h-2.4c-.7 0-1 .3-1 1v.4H7.2z"
      fill="var(--paper)"
    />
  </svg>
)

type BalloonTarget = { id: number; x: number; y: number }
type BalloonShard = { x: number; y: number; rotation: number; delay: number }
type PoppingBalloon = { id: number; shards: BalloonShard[] }
type BalloonShardStyle = CSSProperties & {
  '--burst-x': string
  '--burst-y': string
  '--burst-rotate': string
  '--burst-delay': string
}

const balloonPositions = [
  { x: 10, y: 22 },
  { x: 30, y: 6 },
  { x: 50, y: 25 },
  { x: 70, y: 8 },
  { x: 90, y: 20 },
  { x: 20, y: 10 },
  { x: 80, y: 12 },
  { x: 40, y: 18 },
]

const createBalloonRound = (): BalloonTarget[] => {
  const positions = [...balloonPositions]
  for (let index = positions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[positions[index], positions[swapIndex]] = [positions[swapIndex], positions[index]]
  }

  const count = Math.floor(Math.random() * 3) + 3
  return positions.slice(0, count).map((position, id) => ({ id, ...position }))
}

const createBalloonShards = (): BalloonShard[] =>
  Array.from({ length: 6 }, (_, index) => {
    const angle = Math.random() * Math.PI * 2
    const distance = 30 + Math.random() * 28

    return {
      x: Math.round(Math.cos(angle) * distance),
      y: Math.round(Math.sin(angle) * distance),
      rotation: Math.round(Math.random() * 360 - 180),
      delay: index * 0.02,
    }
  })

export default function Connect() {
  const [poppedBalloons, setPoppedBalloons] = useState<number[]>([])
  const [poppingBalloons, setPoppingBalloons] = useState<PoppingBalloon[]>([])
  const [balloons, setBalloons] = useState<BalloonTarget[]>(() =>
    balloonPositions.slice(0, 5).map((position, id) => ({ id, ...position }))
  )
  const gameComplete = poppedBalloons.length === balloons.length && poppingBalloons.length === 0

  useEffect(() => {
    setBalloons(createBalloonRound())
  }, [])

  useEffect(() => {
    if (!gameComplete) return

    const timeoutId = window.setTimeout(() => {
      setPoppedBalloons([])
      setBalloons(createBalloonRound())
    }, 2500)
    return () => window.clearTimeout(timeoutId)
  }, [gameComplete])

  const connectLinks = [
    {
      icon: FiverrIcon,
      label: 'Fiverr',
      href: 'https://www.fiverr.com/s/gvNdB0o',
      isExternal: true,
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:khwajaidrees22@gmail.com',
      preview: 'khwajaidrees22@gmail.com',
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
      preview: 'https://www.linkedin.com/in/khawaja-idrees-227a0b330/',
      isExternal: true,
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/KhawajaIdrees',
      preview: 'https://github.com/KhawajaIdrees',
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

      <div className="grid gap-y-12 md:grid-cols-[.9fr_1.1fr] md:gap-y-0">
        <div id="connect" className="max-md:text-center md:border-r md:border-border-light md:pr-10">
          <h3 className="editorial-face mb-5 text-[38px] leading-tight md:text-[46px]">
            <span className="block">Have a project</span>
            <span className="block">or a question?</span>
            <span className="block text-text-secondary">Let&apos;s make it real.</span>
          </h3>

          <div className="mt-8">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-text-secondary">BALLOON BREAK</p>
              <p className="font-mono text-[11px] text-text-secondary" aria-live="polite">
                {poppedBalloons.length}/{balloons.length} popped
              </p>
            </div>
            <p className="mt-2 text-sm text-text-secondary">Pop every balloon.</p>

            <div className="relative mt-4 h-[88px]">
              {gameComplete ? (
                <div className="flex h-full w-full items-center justify-center animate-fadeInUp" role="status" aria-live="polite">
                  <p className="display-face text-center text-[32px] leading-none text-text-secondary md:text-[40px]">
                    YAY! GOOD JOB!
                  </p>
                </div>
              ) : (
                balloons
                  .filter((balloon) => (
                    !poppedBalloons.includes(balloon.id) ||
                    poppingBalloons.some(({ id }) => id === balloon.id)
                  ))
                  .map((balloon) => {
                    const poppingBalloon = poppingBalloons.find(({ id }) => id === balloon.id)

                    return (
                      <button
                        key={balloon.id}
                        type="button"
                        aria-label="Pop balloon"
                        disabled={Boolean(poppingBalloon)}
                        onClick={() => {
                          setPoppedBalloons((current) => (
                            current.includes(balloon.id) ? current : [...current, balloon.id]
                          ))
                          setPoppingBalloons((current) => (
                            current.some(({ id }) => id === balloon.id)
                              ? current
                              : [...current, { id: balloon.id, shards: createBalloonShards() }]
                          ))
                        }}
                        style={{ left: `${balloon.x}%`, top: `${balloon.y}%` }}
                        className="absolute flex h-16 w-10 -translate-x-1/2 flex-col items-center justify-start transition-smooth hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
                      >
                        <span className="relative mt-1 h-9 w-7">
                          <span
                            className={`absolute inset-0 rounded-[50%_50%_46%_46%] bg-text-secondary ${
                              poppingBalloon ? 'animate-balloon-tear' : ''
                            }`}
                          >
                            <span className="absolute -bottom-[3px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-text-secondary" />
                          </span>
                          {poppingBalloon?.shards.map((shard, index) => {
                            const shardStyle: BalloonShardStyle = {
                              '--burst-x': `${shard.x}px`,
                              '--burst-y': `${shard.y}px`,
                              '--burst-rotate': `${shard.rotation}deg`,
                              '--burst-delay': `${shard.delay}s`,
                            }

                            return (
                              <span
                                key={index}
                                className="balloon-shard"
                                style={shardStyle}
                                onAnimationEnd={index === poppingBalloon.shards.length - 1 ? () => {
                                  setPoppingBalloons((current) => current.filter(({ id }) => id !== balloon.id))
                                } : undefined}
                              />
                            )
                          })}
                        </span>
                        <span
                          className={`h-5 w-px bg-text-secondary ${
                            poppingBalloon ? 'animate-balloon-tear' : ''
                          }`}
                        />
                      </button>
                    )
                  })
              )}
            </div>

            <div className="mt-3 min-h-7">
              {!gameComplete && <p className="text-xs text-text-secondary">Tap each balloon to pop it.</p>}
            </div>
          </div>
        </div>

        <nav aria-label="Connect links" className="md:pl-10">
          {connectLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href || '#'}
                download={link.download}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="group relative flex items-center gap-4 border-b border-border-light py-4 transition-smooth hover:bg-surface hover:px-2"
              >
                <Icon
                  size={18}
                  className={`shrink-0 text-text-secondary transition-smooth group-hover:text-text-primary ${
                    link.label === 'Fiverr' ? 'scale-[1.5]' : ''
                  }`}
                  strokeWidth={1.6}
                />
                <span className="display-face min-w-0 text-[27px] leading-none transition-smooth group-hover:text-text-primary md:text-[32px]">
                  {link.label}
                </span>
                {link.preview && (
                  <span role="tooltip" className="pointer-events-none absolute bottom-full right-0 z-20 mb-2 max-w-[min(80vw,420px)] -translate-y-1 break-all rounded border border-border-light bg-cream px-3 py-2 font-mono text-xs leading-relaxed text-text-primary opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {link.preview}
                  </span>
                )}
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
