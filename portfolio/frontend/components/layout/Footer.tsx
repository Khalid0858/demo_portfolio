'use client'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Code2, Heart, ArrowUp } from 'lucide-react'

const SOCIALS = [
  { icon: Github,   href: 'https://github.com',   label: 'GitHub'   },
  { icon: Linkedin, href: 'https://linkedin.com',  label: 'LinkedIn' },
  { icon: Twitter,  href: 'https://twitter.com',   label: 'Twitter'  },
]
const NAV = ['About','Skills','Projects','Experience','Contact']

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer style={{ background: 'hsl(var(--background))', borderTop: '1px solid hsl(var(--border))' }}>
      <div className="container-max px-5 md:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))' }}>
                <Code2 size={15} className="text-white" />
              </div>
              <span className="font-display font-bold" style={{ color: 'hsl(var(--foreground))' }}>
                alex<span style={{ color: 'hsl(var(--primary))' }}>.dev</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
              Building digital experiences that make a difference.
              Available for freelance and full-time opportunities.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-widest mb-4"
              style={{ color: 'hsl(var(--foreground))' }}>Navigation</h4>
            <ul className="space-y-2">
              {NAV.map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`}
                    className="text-sm transition-colors hover:text-primary"
                    style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-widest mb-4"
              style={{ color: 'hsl(var(--foreground))' }}>Connect</h4>
            <div className="flex gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.a key={label} whileHover={{ scale: 1.12, y: -2 }} whileTap={{ scale: 0.95 }}
                  href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                  style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}>
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: '1px solid hsl(var(--border))' }}>
          <p className="text-xs flex items-center gap-1.5" style={{ color: 'hsl(var(--muted-foreground))' }}>
            © {new Date().getFullYear()} Alex Morgan — Built with{' '}
            <Heart size={11} className="text-rose-400" /> using Next.js & Tailwind CSS
          </p>
          <motion.button
            whileHover={{ y: -3 }} whileTap={{ scale: 0.92 }}
            onClick={scrollTop}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
            style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={13} /> Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
