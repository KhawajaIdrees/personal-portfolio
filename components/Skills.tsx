'use client'

export default function Skills() {
  const topSkills = [
    'React',
    'Next.js',
    'JavaScript',
    'TypeScript',
    'Tailwind CSS',
    'Bootstrap',
    'Framer Motion',
    'ASP.NET',
  ]

  const bottomSkills = [
    'Node.js',
    'Supabase',
    'PostgreSQL',
    'MongoDB',
    'SQL',
    'Git',
    'GitHub',
    'Vercel',
  ]

  return (
    <section id="skills" className="section-shell py-14">
      <div className="section-label">
        <span className="display-face text-[52px] leading-none text-text-secondary md:text-[64px] lg:text-[76px]">02</span>
        <div className="flex items-center gap-4 flex-1">
          <div className="h-px w-12 bg-border-light"></div>
          <h2 className="text-xs font-semibold tracking-widest whitespace-nowrap">SKILLS</h2>
        </div>
      </div>

      <div className="space-y-3 overflow-hidden">
        {[topSkills, bottomSkills].map((skills, rowIndex) => (
          <div
            key={rowIndex}
            className={`skill-rail overflow-hidden ${rowIndex === 1 ? 'skill-rail-reverse' : ''}`}
          >
            <div className="skill-rail-track flex w-max">
              {[false, true].map((duplicate) => (
                <div
                  key={String(duplicate)}
                  className="flex shrink-0 gap-3 pr-3"
                  aria-hidden={duplicate}
                >
                  {skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex h-[54px] min-w-[130px] items-center justify-center border border-border-light bg-surface px-5 font-mono text-xs font-semibold text-text-primary md:h-[58px] md:min-w-[150px] md:text-sm"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
