'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, X, Loader2, ChevronRight, Layers } from 'lucide-react'
import axios from 'axios'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const FILTERS = [
  { value: 'all',       label: 'All'        },
  { value: 'fullstack', label: 'Full Stack' },
  { value: 'frontend',  label: 'Frontend'   },
  { value: 'backend',   label: 'Backend'    },
  { value: 'mobile',    label: 'Mobile'     },
]

type Project = {
  _id: string
  title: string
  description: string
  longDescription?: string
  image: string
  techStack: string[]
  category: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

const FALLBACK: Project[] = [
  { _id:'1', title:'E-Commerce Platform', featured:true, category:'fullstack',
    description:'Full-stack e-commerce with real-time inventory, Stripe payments, and admin dashboard.',
    longDescription:'A comprehensive e-commerce platform built with Next.js and Node.js. Features include real-time inventory, Stripe integration, admin analytics, order management, and automated email notifications.',
    image:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    techStack:['Next.js','Node.js','MongoDB','Stripe','Tailwind','Redis'], liveUrl:'#', githubUrl:'#' },
  { _id:'2', title:'AI Chat Application', featured:true, category:'fullstack',
    description:'Real-time GPT-4 powered chat with WebSocket streaming and conversation history.',
    longDescription:'A modern AI chat platform with real-time streaming, multi-model support, conversation memory, custom system prompts, code highlighting, and export functionality.',
    image:'https://images.unsplash.com/photo-1676299081847-824916de030a?w=800&q=80',
    techStack:['React','Socket.io','Express','OpenAI','Redis','PostgreSQL'], liveUrl:'#', githubUrl:'#' },
  { _id:'3', title:'Analytics Dashboard', featured:false, category:'frontend',
    description:'Interactive real-time dashboard with D3.js charts and automated reporting.',
    longDescription:'A powerful analytics platform with drag-and-drop dashboards, real-time WebSocket updates, CSV export, and scheduled email reports.',
    image:'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    techStack:['React','D3.js','Node.js','PostgreSQL','Chart.js'], liveUrl:'#', githubUrl:'#' },
  { _id:'4', title:'DevOps Pipeline CLI', featured:false, category:'backend',
    description:'CI/CD automation with Kubernetes orchestration and zero-downtime deploys.',
    longDescription:'An enterprise CLI that automates container builds, testing, Kubernetes deployments, and rollback. Integrates with GitHub Actions, Slack, and PagerDuty.',
    image:'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    techStack:['Go','Docker','Kubernetes','Terraform','AWS'], githubUrl:'#' },
  { _id:'5', title:'Social Media App', featured:false, category:'mobile',
    description:'Cross-platform mobile app with stories, live streaming, and content discovery.',
    longDescription:'A feature-rich social platform with photo/video sharing, ephemeral stories, live streaming via RTMP, push notifications, and ML-powered recommendations.',
    image:'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
    techStack:['React Native','Firebase','Node.js','GraphQL','AWS S3'], liveUrl:'#', githubUrl:'#' },
  { _id:'6', title:'REST API Boilerplate', featured:false, category:'backend',
    description:'Production-ready Node.js REST API with auth, rate limiting, and Swagger docs.',
    longDescription:'An opinionated Node.js API template with role-based auth, API versioning, auto-generated Swagger docs, health checks, graceful shutdown, and Docker Compose setup.',
    image:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    techStack:['Node.js','Express','MongoDB','JWT','Docker','Jest'], githubUrl:'#' },
]

/* ── Project Card ─────────────────────────────────────── */
function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group rounded-2xl overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-2xl"
      style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        {project.featured && (
          <span
            className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold text-white"
            style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))' }}
          >
            Featured
          </span>
        )}
        <span
          className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize"
          style={{ background: 'hsl(var(--card) / 0.88)', color: 'hsl(var(--foreground))' }}
        >
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3
          className="font-display font-bold text-[17px] mb-2 flex items-center justify-between"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          {project.title}
          <ChevronRight
            size={17}
            className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all"
            style={{ color: 'hsl(var(--primary))' }}
          />
        </h3>
        <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {project.description}
        </p>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.slice(0, 4).map((t) => (
            <span key={t} className="tag text-[11px]">{t}</span>
          ))}
          {project.techStack.length > 4 && (
            <span className="tag text-[11px]">+{project.techStack.length - 4}</span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          {project.liveUrl && project.liveUrl !== '#' && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{ background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))' }}>
              <ExternalLink size={11} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-lg transition-all hover:scale-105"
              style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--foreground))' }}>
              <Github size={11} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

/* ── Modal ────────────────────────────────────────────── */
function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <motion.div
      key="modal-backdrop"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90svh] overflow-y-auto rounded-2xl"
        style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110 focus-ring"
          style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--foreground))' }}
          aria-label="Close"
        >
          <X size={16} />
        </button>

        <div className="h-56 overflow-hidden rounded-t-2xl">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex items-start gap-3 mb-4">
            <h3 className="flex-1 text-2xl md:text-3xl font-display font-extrabold" style={{ color: 'hsl(var(--foreground))' }}>
              {project.title}
            </h3>
            <span className="tag-primary capitalize mt-1">{project.category}</span>
          </div>

          <p className="leading-relaxed text-[15px] mb-6" style={{ color: 'hsl(var(--muted-foreground))' }}>
            {project.longDescription || project.description}
          </p>

          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(var(--foreground))' }}>
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-lg text-sm font-medium font-mono"
                  style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--foreground))' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            {project.liveUrl && project.liveUrl !== '#' && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="btn-gradient flex items-center gap-2 px-5 py-2.5 text-sm">
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                className="btn-ghost flex items-center gap-2 px-5 py-2.5 text-sm">
                <Github size={15} /> View Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Main section ─────────────────────────────────────── */
export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [projects, setProjects] = useState<Project[]>([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    axios.get(`${API}/projects`)
      .then((r) => setProjects(r.data.data))
      .catch(() => setProjects(FALLBACK))
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" ref={ref} className="section-padding"
      style={{ background: 'hsl(var(--card))', borderTop: '1px solid hsl(var(--border))' }}>
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }} className="text-center mb-12"
        >
          <p className="section-label mb-3">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4"
            style={{ color: 'hsl(var(--foreground))' }}>
            Featured Projects
          </h2>
          <p className="max-w-xl mx-auto text-base" style={{ color: 'hsl(var(--muted-foreground))' }}>
            A curated selection of projects that showcase my range and depth.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15 }} className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {FILTERS.map(({ value, label }) => (
            <motion.button key={value} whileTap={{ scale: 0.95 }} onClick={() => setFilter(value)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: filter === value ? 'hsl(var(--primary))' : 'hsl(var(--muted))',
                color:      filter === value ? '#fff' : 'hsl(var(--muted-foreground))',
              }}>
              {label}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid / Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-80" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Layers size={40} className="mx-auto mb-3 opacity-30" style={{ color: 'hsl(var(--foreground))' }} />
            <p style={{ color: 'hsl(var(--muted-foreground))' }}>No projects in this category yet.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <ProjectCard key={p._id} project={p} onClick={() => setSelected(p)} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && <Modal key="project-modal" project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
