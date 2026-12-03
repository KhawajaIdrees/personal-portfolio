'use client'

import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border-light px-10 py-6 max-md:px-5">
      <div className="flex flex-col items-center justify-between gap-3 text-center text-[12px] text-text-secondary md:flex-row md:text-left md:text-[14px]">
        <p>&copy; 2026 Khawaja Idrees. All Rights Reserved.</p>
        <div className="flex items-center gap-3">
          <span>Pakistan</span>
          <span aria-hidden="true">·</span>
          <a href="mailto:khwajaidrees22@gmail.com" aria-label="Email Khawaja Idrees" className="inline-flex items-center gap-1 transition-smooth hover:text-text-primary">
            Email
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
