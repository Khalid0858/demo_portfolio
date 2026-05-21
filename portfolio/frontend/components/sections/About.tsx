'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Calendar, Coffee, Rocket, Code2, Users } from 'lucide-react'

const STATS = [
  { icon: Calendar, value: '3+',  label: 'Years experience'   },
  { icon: Code2,    value: '50+', label: 'Projects delivered' },
  { icon: Users,    value: '20+', label: 'Happy clients'      },
  { icon: Coffee,   value: '∞',   label: 'Cups of coffee'     },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding"
      style={{ background: 'hsl(var(--card))', borderTop: '1px solid hsl(var(--border))' }}
    >
      <div className="container-max">
        {/* Header */}
        <motion.div {...fadeUp(0)} animate={inView ? fadeUp(0).animate : {}} className="text-center mb-16">
          <p className="section-label mb-3">About Me</p>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold" style={{ color: 'hsl(var(--foreground))' }}>
            The Developer Behind the Code
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">

          {/* Avatar card */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative w-72 h-80 md:w-80 md:h-96">
              {/* Decorative tilted frames */}
              <div
                className="absolute inset-0 rounded-3xl rotate-6 opacity-40"
                style={{ background: 'linear-gradient(135deg, hsl(var(--primary) / 0.35), hsl(var(--secondary) / 0.2))' }}
              />
              <div
                className="absolute inset-0 rounded-3xl -rotate-3"
                style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}
              />
              {/* Photo area */}
              <div
                className="absolute inset-3 rounded-2xl overflow-hidden flex flex-col items-center justify-center gap-3"
                style={{ background: 'linear-gradient(160deg, hsl(var(--primary) / 0.12), hsl(var(--secondary) / 0.08))' }}
              >
                <div
                  className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-extrabold font-display text-white"
                  style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))' }}
                >
                  AM
                </div>
                <p className="text-xs font-medium px-4 text-center" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Replace with your photo
                </p>
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -right-5 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg"
                style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', color: 'hsl(var(--foreground))' }}
              >
                <MapPin size={14} style={{ color: 'hsl(var(--primary))' }} />
                San Francisco, CA
              </motion.div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold" style={{ color: 'hsl(var(--foreground))' }}>
              Passionate about building things that actually matter
            </h3>
            <div className="space-y-4 text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
              <p>
                Hey! I&apos;m Alex — a full-stack developer with <strong style={{ color: 'hsl(var(--foreground))' }}>3+ years</strong> of
                experience crafting web applications that balance performance with beautiful interfaces.
                I live at the intersection of design and engineering.
              </p>
              <p>
                My journey started with curiosity — tinkering with HTML in a browser console, then
                spiraling into React, Node.js, and cloud architectures. Today I architect scalable systems
                and lead frontend development at startups and enterprises alike.
              </p>
              <p>
                When I&apos;m not shipping code, you&apos;ll find me contributing to open source,
                writing technical articles, or out hiking with my camera.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 pt-2">
              {STATS.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.45 }}
                  className="p-4 rounded-xl text-center"
                  style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}
                >
                  <Icon size={18} className="mx-auto mb-2" style={{ color: 'hsl(var(--primary))' }} />
                  <div className="text-2xl font-display font-extrabold" style={{ color: 'hsl(var(--foreground))' }}>
                    {value}
                  </div>
                  <div className="text-[11px] leading-tight mt-0.5" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#contact" className="btn-gradient flex items-center gap-2 px-6 py-3 text-sm">
                <Rocket size={15} /> Get in Touch
              </a>
              <a href="/cv.pdf" download className="btn-ghost flex items-center gap-2 px-6 py-3 text-sm">
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
