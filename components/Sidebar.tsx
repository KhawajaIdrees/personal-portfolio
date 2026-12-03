import ThemeToggle from './ThemeToggle'

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[var(--rail)] flex-col items-center justify-between border-r border-border-light bg-cream py-5 max-md:hidden">
      <div className="brand-mark text-2xl font-black tracking-wide">KI</div>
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
