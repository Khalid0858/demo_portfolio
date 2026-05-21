'use client'
import { motion } from 'framer-motion'
import { Github, Linkedin, ArrowDown, Sparkles, Download, ExternalLink, Terminal } from 'lucide-react'

const stagger = {
  container: { animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } },
  item: {
    initial:  { opacity: 0, y: 28 },
    animate:  { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  },
}

const SOCIALS = [
  { icon: Github,   href: 'https://github.com',   label: 'GitHub'   },
  { icon: Linkedin, href: 'https://linkedin.com',  label: 'LinkedIn' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden dot-grid"
      style={{ background: 'hsl(var(--background))' }}
    >
      {/* Background orbs */}
      <div className="orb orb-1 w-[520px] h-[520px] top-[-80px] left-[-100px] opacity-70" />
      <div className="orb orb-2 w-[420px] h-[420px] top-[30%] right-[-80px] opacity-50" />
      <div className="orb orb-3 w-[340px] h-[340px] bottom-[-40px] left-[30%] opacity-40" />

      <div className="container-max section-padding relative z-10 flex flex-col items-center text-center">
        <motion.div
          variants={stagger.container}
          initial="initial"
          animate="animate"
          className="flex flex-col items-center gap-6"
        >
          {/* Status badge */}
          <motion.div variants={stagger.item}>
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{
                background: 'hsl(var(--primary) / 0.09)',
                color: 'hsl(var(--primary))',
                border: '1px solid hsl(var(--primary) / 0.22)',
              }}
            >
              <Sparkles size={13} />
              Open to new opportunities
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={stagger.item}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-display font-extrabold leading-[1.02] tracking-tight"
            style={{ color: 'hsl(var(--foreground))' }}
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text">Alex Morgan</span>
          </motion.h1>

          {/* Sub-title */}
          <motion.div
            variants={stagger.item}
            className="flex flex-wrap items-center justify-center gap-3 text-xl md:text-2xl font-display font-semibold"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            <Terminal size={20} style={{ color: 'hsl(var(--primary))' }} />
            <span>Full Stack Developer</span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(var(--secondary))' }} />
            <span>UI/UX Enthusiast</span>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={stagger.item}
            className="max-w-2xl text-lg md:text-xl leading-relaxed"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            I craft high-performance web applications with beautiful, intuitive interfaces
            and rock-solid backends. Turning complex problems into elegant digital products —
            one commit at a time.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={stagger.item} className="flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className="btn-gradient flex items-center gap-2 px-7 py-3.5 text-sm">
              <ExternalLink size={16} />
              View Projects
            </a>
            <a href="/cv.pdf" download className="btn-ghost flex items-center gap-2 px-7 py-3.5 text-sm">
              <Download size={16} />
              Download CV
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={stagger.item} className="flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="btn-ghost flex items-center gap-2 px-5 py-2.5 text-sm"
                style={{ color: 'hsl(var(--muted-foreground))' }}
              >
                <Icon size={16} />
                {label}
              </a>
            ))}
          </motion.div>

          {/* Tech stack chips */}
          <motion.div variants={stagger.item} className="flex flex-wrap justify-center gap-2 mt-2">
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'TailwindCSS'].map((t) => (
              <span key={t} className="tag font-mono text-[11px]">{t}</span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs font-medium focus-ring rounded"
        style={{ color: 'hsl(var(--muted-foreground))' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={18} />
        </motion.div>
        scroll
      </motion.a>
    </section>
  )
}
