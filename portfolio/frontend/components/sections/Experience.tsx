'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap, MapPin, CalendarDays } from 'lucide-react'

const TIMELINE = [
  {
    type:     'work',
    role:     'Senior Full Stack Developer',
    org:      'TechFlow Inc.',
    period:   '2023 – Present',
    location: 'San Francisco, CA',
    summary:  'Lead frontend architecture for a SaaS platform serving 50 k+ users. Migrated legacy codebase to Next.js, cutting load time by 60 %. Mentor 3 junior engineers and own the design-system.',
    tags:     ['Next.js','TypeScript','AWS','Team Leadership'],
  },
  {
    type:     'work',
    role:     'Full Stack Developer',
    org:      'Startup Labs',
    period:   '2022 – 2023',
    location: 'Remote',
    summary:  'Shipped 5 MVPs across fintech, edtech, and e-commerce verticals in under 12 months. Architected a microservices backend handling 10 M+ requests/month with 99.9 % uptime.',
    tags:     ['Node.js','Microservices','React','PostgreSQL'],
  },
  {
    type:     'work',
    role:     'Frontend Developer',
    org:      'Digital Agency Co.',
    period:   '2021 – 2022',
    location: 'New York, NY',
    summary:  'Delivered 15+ client websites and web apps. Specialised in React, animations, and responsive design. Raised average Lighthouse score from 62 → 94 across the client portfolio.',
    tags:     ['React','Performance','Animation','Client Work'],
  },
  {
    type:     'education',
    role:     'B.Sc. Computer Science',
    org:      'UC Berkeley',
    period:   '2017 – 2021',
    location: 'Berkeley, CA',
    summary:  'Focused on software engineering, algorithms, and distributed systems. Graduated with honours. Built an open-source developer toolkit that gained 200+ GitHub stars.',
    tags:     ['Algorithms','Distributed Systems','Open Source'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="experience"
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
          <p className="section-label mb-3">Career Path</p>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold" style={{ color: 'hsl(var(--foreground))' }}>
            Experience &amp; Education
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical track */}
          <div
            className="timeline-track absolute left-[19px] md:left-1/2 md:-translate-x-px top-4 bottom-4 w-0.5"
          />

          {TIMELINE.map((item, i) => {
            const isLeft = i % 2 === 0
            const isWork = item.type === 'work'
            const dotColor = isWork ? 'hsl(var(--primary))' : 'hsl(var(--accent))'

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex mb-10 last:mb-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Dot */}
                <div
                  className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full border-2 z-10 mt-[22px]"
                  style={{
                    background:  dotColor,
                    borderColor: 'hsl(var(--background))',
                    boxShadow:   `0 0 0 4px ${isWork ? 'hsl(var(--primary) / 0.15)' : 'hsl(var(--accent) / 0.15)'}`,
                  }}
                />

                {/* Spacer (desktop) */}
                <div className="hidden md:block w-1/2" />

                {/* Card */}
                <div className={`ml-10 md:ml-0 md:w-1/2 ${isLeft ? 'md:pl-8' : 'md:pr-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.015 }}
                    className="p-5 md:p-6 rounded-2xl transition-all duration-200"
                    style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  >
                    {/* Type badge */}
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center"
                        style={{ background: isWork ? 'hsl(var(--primary) / 0.1)' : 'hsl(var(--accent) / 0.1)' }}
                      >
                        {isWork
                          ? <Briefcase size={13} style={{ color: 'hsl(var(--primary))' }} />
                          : <GraduationCap size={13} style={{ color: 'hsl(var(--accent))' }} />}
                      </div>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: isWork ? 'hsl(var(--primary))' : 'hsl(var(--accent))' }}
                      >
                        {item.type}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[17px] mb-0.5" style={{ color: 'hsl(var(--foreground))' }}>
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold mb-2" style={{ color: dotColor }}>
                      {item.org}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mb-3"
                      style={{ color: 'hsl(var(--muted-foreground))' }}>
                      <span className="flex items-center gap-1">
                        <CalendarDays size={11} /> {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={11} /> {item.location}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {item.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span key={t} className="tag text-[11px]">{t}</span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
