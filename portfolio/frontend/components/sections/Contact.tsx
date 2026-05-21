'use client'
import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Mail, MapPin, Phone, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

type Fields = { name: string; email: string; message: string }
type FieldErrors = Partial<Fields>
type Status = 'idle' | 'loading' | 'success'

const INFO = [
  { icon: Mail,   label: 'Email',    value: 'alex@example.com',   href: 'mailto:alex@example.com'    },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA',  href: null                         },
  { icon: Phone,  label: 'Phone',    value: '+1 (555) 000-0000',  href: 'tel:+15550000000'           },
]

function validate(f: Fields): FieldErrors {
  const errs: FieldErrors = {}
  if (!f.name.trim() || f.name.trim().length < 2)        errs.name    = 'Name must be at least 2 characters'
  if (!/^\S+@\S+\.\S+$/.test(f.email))                   errs.email   = 'Enter a valid email address'
  if (!f.message.trim() || f.message.trim().length < 10) errs.message = 'Message must be at least 10 characters'
  return errs
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const [form, setForm]     = useState<Fields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
    if (errors[name as keyof Fields]) setErrors((p) => ({ ...p, [name]: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('loading')
    try {
      await axios.post(`${API}/contact`, form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      toast.success("Message sent! I'll get back to you within 24 hours. 🎉")
    } catch (err: unknown) {
      setStatus('idle')
      if (axios.isAxiosError(err) && err.response?.data?.errors) {
        const apiErrs: FieldErrors = {}
        err.response.data.errors.forEach((e: { field: string; message: string }) => {
          apiErrs[e.field as keyof Fields] = e.message
        })
        setErrors(apiErrs)
      } else {
        toast.error('Something went wrong. Please try again.')
      }
    }
  }

  const inputBase =
    'w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 font-sans'
  const inputStyle = {
    background:  'hsl(var(--muted))',
    color:       'hsl(var(--foreground))',
    border:      '1px solid hsl(var(--border))',
  }
  const inputFocusStyle = (field: keyof Fields) =>
    errors[field] ? { ...inputStyle, borderColor: '#ef4444' } : inputStyle

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding"
      style={{ background: 'hsl(var(--card))', borderTop: '1px solid hsl(var(--border))' }}
    >
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }} className="text-center mb-16"
        >
          <p className="section-label mb-3">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4"
            style={{ color: 'hsl(var(--foreground))' }}>
            Let&apos;s Work Together
          </h2>
          <p className="max-w-lg mx-auto text-base" style={{ color: 'hsl(var(--muted-foreground))' }}>
            Have a project in mind, a role to fill, or just want to say hi?
            Drop me a message and I&apos;ll reply within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">

          {/* Left: info + availability */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="p-6 rounded-2xl space-y-5"
              style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}>
              <div>
                <h3 className="font-display font-bold text-lg mb-1" style={{ color: 'hsl(var(--foreground))' }}>
                  Contact Information
                </h3>
                <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  Prefer email? Use the details below.
                </p>
              </div>
              {INFO.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'hsl(var(--primary) / 0.1)' }}>
                    <Icon size={15} style={{ color: 'hsl(var(--primary))' }} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider mb-0.5"
                      style={{ color: 'hsl(var(--muted-foreground))' }}>{label}</p>
                    {href
                      ? <a href={href} className="text-sm font-medium hover:underline"
                          style={{ color: 'hsl(var(--foreground))' }}>{value}</a>
                      : <p className="text-sm font-medium" style={{ color: 'hsl(var(--foreground))' }}>{value}</p>}
                  </div>
                </div>
              ))}
            </div>

            {/* Availability pill */}
            <div className="flex items-center gap-3 p-4 rounded-xl"
              style={{ background: 'hsl(142 72% 44% / 0.09)', border: '1px solid hsl(142 72% 44% / 0.22)' }}>
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold" style={{ color: 'hsl(142 60% 34%)' }}>
                  Available for Work
                </p>
                <p className="text-xs" style={{ color: 'hsl(142 40% 48%)' }}>
                  Open to freelance &amp; full-time roles
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <div className="p-6 md:p-8 rounded-2xl"
              style={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}>

              {status === 'success' ? (
                /* Success state */
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{ background: 'hsl(142 72% 44% / 0.12)' }}>
                    <CheckCircle2 size={32} style={{ color: 'hsl(142 72% 40%)' }} />
                  </div>
                  <h3 className="font-display font-bold text-2xl" style={{ color: 'hsl(var(--foreground))' }}>
                    Message Sent!
                  </h3>
                  <p className="text-base" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    Thanks for reaching out. I&apos;ll reply within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-ghost px-6 py-2.5 text-sm mt-2"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                /* Form */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium mb-1.5"
                        style={{ color: 'hsl(var(--foreground))' }}>
                        Name <span style={{ color: 'hsl(var(--primary))' }}>*</span>
                      </label>
                      <input
                        type="text" name="name" value={form.name}
                        onChange={handleChange} placeholder="John Doe"
                        className={`${inputBase} focus-ring`}
                        style={inputFocusStyle('name')}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs flex items-center gap-1" style={{ color: '#ef4444' }}>
                          <AlertCircle size={11} /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium mb-1.5"
                        style={{ color: 'hsl(var(--foreground))' }}>
                        Email <span style={{ color: 'hsl(var(--primary))' }}>*</span>
                      </label>
                      <input
                        type="email" name="email" value={form.email}
                        onChange={handleChange} placeholder="john@example.com"
                        className={`${inputBase} focus-ring`}
                        style={inputFocusStyle('email')}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs flex items-center gap-1" style={{ color: '#ef4444' }}>
                          <AlertCircle size={11} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium mb-1.5"
                      style={{ color: 'hsl(var(--foreground))' }}>
                      Message <span style={{ color: 'hsl(var(--primary))' }}>*</span>
                    </label>
                    <textarea
                      name="message" value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell me about your project or idea…"
                      className={`${inputBase} resize-none focus-ring`}
                      style={inputFocusStyle('message')}
                    />
                    <div className="flex items-start justify-between mt-1">
                      {errors.message ? (
                        <p className="text-xs flex items-center gap-1" style={{ color: '#ef4444' }}>
                          <AlertCircle size={11} /> {errors.message}
                        </p>
                      ) : <span />}
                      <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        {form.message.length}/2000
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full btn-gradient flex items-center justify-center gap-2 py-3.5 text-sm"
                  >
                    {status === 'loading'
                      ? <><Loader2 size={16} className="animate-spin" /> Sending…</>
                      : <><Send size={16} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
