'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const CATEGORIES = [
  {
    title:  'Frontend',
    color:  '245 80% 66%',
    skills: [
      { name: 'React / Next.js',  level: 95 },
      { name: 'TypeScript',       level: 90 },
      { name: 'Tailwind CSS',     level: 93 },
      { name: 'Framer Motion',    level: 82 },
      { name: 'Vue.js',           level: 74 },
      { name: 'GraphQL (client)', level: 78 },
    ],
  },
  {
    title:  'Backend',
    color:  '278 76% 66%',
    skills: [
      { name: 'Node.js / Express', level: 93 },
      { name: 'REST API Design',   level: 95 },
      { name: 'Python / FastAPI',  level: 82 },
      { name: 'GraphQL (server)',  level: 76 },
      { name: 'WebSockets',        level: 80 },
      { name: 'Microservices',     level: 74 },
    ],
  },
  {
    title:  'Database & DevOps',
    color:  '162 66% 44%',
    skills: [
      { name: 'MongoDB',        level: 91 },
      { name: 'PostgreSQL',     level: 86 },
      { name: 'Redis',          level: 78 },
      { name: 'Docker / K8s',  level: 76 },
      { name: 'AWS / Vercel',  level: 82 },
      { name: 'CI/CD',         level: 80 },
    ],
  },
]

const TECH_PILLS = [
  'React','Next.js','TypeScript','Node.js','MongoDB','PostgreSQL',
  'Docker','AWS','Python','GraphQL','Redis','Tailwind','Jest','Git',
]

function Bar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium" style={{ color: 'hsl(var(--foreground))' }}>{name}</span>
        <span className="text-xs font-mono" style={{ color: 'hsl(var(--muted-foreground))' }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'hsl(var(--muted))' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, hsl(${color}), hsl(${color} / 0.6))` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding"
      style={{ background: 'hsl(var(--background))' }}
    >
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Technical Skills</p>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4" style={{ color: 'hsl(var(--foreground))' }}>
            My Tech Arsenal
          </h2>
          <p className="max-w-lg mx-auto text-base" style={{ color: 'hsl(var(--muted-foreground))' }}>
            Tools and technologies I use daily to build production-grade applications.
          </p>
        </motion.div>

        {/* Floating pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-14"
        >
          {TECH_PILLS.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.82 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.06 * i, duration: 0.35 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="tag font-mono text-xs cursor-default"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        {/* Skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map(({ title, color, skills }, ci) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12 * ci, duration: 0.55 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl transition-all duration-300"
              style={{
                background: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
              }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `hsl(${color} / 0.12)` }}
                >
                  <div className="w-3.5 h-3.5 rounded-full" style={{ background: `hsl(${color})` }} />
                </div>
                <h3 className="font-display font-bold text-lg" style={{ color: 'hsl(var(--foreground))' }}>
                  {title}
                </h3>
              </div>

              {skills.map((s, si) => (
                <Bar key={s.name} {...s} color={color} delay={0.15 + ci * 0.08 + si * 0.06} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
