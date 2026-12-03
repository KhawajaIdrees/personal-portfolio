'use client'

export default function Experience() {
  const experiences = [
    {
      date: 'Jun 2026 – Present',
      title: 'Internee Web Developer',
      company: 'Bahria University',
      description: 'Supporting web-focused initiatives through hands-on learning and practical development.',
    },
    {
      date: 'Jul – Aug 2025',
      title: 'AI Web Developer',
      company: 'Nexium Technologies',
      description: 'Completed an internship focused on developing AI-integrated web experiences.',
    },
    {
      date: '2023 – Present',
      title: 'Freelance Developer',
      company: 'Self-employed',
      description: 'Helping clients and brands build fast, modern and user-friendly websites.',
    },
  ]

  return (
    <section id="experience" className="section-shell">
      <div className="section-label">
        <span className="display-face text-[52px] leading-none text-text-secondary md:text-[64px] lg:text-[76px]">04</span>
        <div className="flex items-center gap-4 flex-1">
          <div className="h-px w-12 bg-border-light"></div>
          <h2 className="text-xs font-semibold tracking-widest whitespace-nowrap">EXPERIENCE</h2>
        </div>
      </div>

      <div className="relative border-t border-text-primary">
        <div className="grid grid-cols-1 gap-10 max-md:text-center md:grid-cols-3 md:gap-10">
          {experiences.map((exp, i) => (
            <div key={exp.title} className="relative pt-7">
              <div className="absolute -top-[5px] left-0 h-2 w-2 rounded-full bg-text-primary"></div>
              <p className="display-face mb-5 text-[52px] leading-none text-text-primary md:text-[64px] lg:text-[76px]">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mb-3 text-[12px] font-bold text-text-secondary md:text-[13px]">{exp.date}</p>
              <h4 className="mb-2 text-[17px] font-bold text-text-primary md:text-[19px]">{exp.title}</h4>
              <p className="mb-3 text-[12px] font-bold text-text-secondary md:text-[13px]">{exp.company}</p>
              <p className="mx-auto max-w-xs text-[12px] leading-[1.7] text-text-secondary md:mx-0 md:text-[13px]">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
