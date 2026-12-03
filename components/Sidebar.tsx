import Image from 'next/image'
import ThemeToggle from './ThemeToggle'

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[var(--rail)] flex-col items-center justify-between border-r border-border-light bg-cream py-5 max-md:hidden">
      <a href="/" aria-label="Khawaja Idrees home" className="max-[900px]:hidden">
        <Image src="/icon.svg" alt="" width={40} height={40} priority />
      </a>
      <div className="flex h-96 items-center justify-center">
        <div
          className="whitespace-nowrap text-[15px] font-black tracking-[.34em]"
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            transform: 'rotate(180deg)',
          }}
        >
          KHAWAJA IDREES
        </div>
      </div>

      <ThemeToggle />
    </aside>
  )
}
