'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Check,
  Copy,
  ArrowUpRight,
  MessageSquare,
  Clock
} from 'lucide-react'
import emailjs from '@emailjs/browser'
import { personalInfo } from '../data/personalInfo'

const INQUIRY_PRESETS = [
  {
    id: 'ai-agents',
    label: 'AI Agents & RAG',
    subject: 'Autonomous AI / RAG Engineering Collaboration',
    template:
      "Hi Arpan, I reviewed your work on PaperLens AI and research proceedings. We are looking to collaborate or hire for autonomous agent architectures and intelligent RAG systems. Let's discuss scope and timeline."
  },
  {
    id: 'full-stack',
    label: 'Full-Stack Systems',
    subject: 'High-Performance Web & Distributed Systems',
    template:
      "Hi Arpan, I'm reaching out regarding a high-impact full-stack software role / contract project requiring Next.js, React, and robust backend engineering. Are you open to discussing opportunities?"
  },
  {
    id: 'research',
    label: 'Research',
    subject: 'Academic & Scholarly Research Inquiry',
    template:
      'Dear Arpan, I came across your publications in IEEE/Springer proceedings. I would like to explore collaborative research on deep learning and applied intelligent systems.'
  },
  {
    id: 'coffee',
    label: 'Quick Sync',
    subject: 'General Technical Connection & Coffee Chat',
    template:
      'Hi Arpan, really impressed by your portfolio and engineering craftsmanship. Would love to connect for a quick 15-minute sync or coffee chat.'
  }
]

const Contact = () => {
  const formRef = useRef(null)
  const messageInputRef = useRef(null)

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [activePreset, setActivePreset] = useState(null)
  const [kolkataTime, setKolkataTime] = useState('')
  const [isPortraitColor, setIsPortraitColor] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date()
        const timeStr = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit'
        })
        setKolkataTime(timeStr)
      } catch {
        setKolkataTime('--:--')
      }
    }
    updateTime()
    const timer = setInterval(updateTime, 15000)
    return () => clearInterval(timer)
  }, [])

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePresetSelect = (preset) => {
    setActivePreset(preset.id)
    setFormData((prev) => ({
      ...prev,
      subject: preset.subject,
      message: preset.template
    }))

    setTimeout(() => {
      messageInputRef.current?.focus()
    }, 120)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.contact.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ||
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_SERVICE_ID)
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ||
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_TEMPLATE_ID)
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ||
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_EMAILJS_PUBLIC_KEY)

    emailjs
      .send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Direct Portfolio Dispatch',
          message: formData.message,
          title: `Portfolio Transmission from ${formData.name}`
        },
        publicKey
      )
      .then(
        () => {
          setStatus('success')
          setFormData({ name: '', email: '', subject: '', message: '' })
          setActivePreset(null)
          setTimeout(() => setStatus(''), 6000)
        },
        (error) => {
          console.error('EmailJS Error:', error)
          setStatus('error')
          setTimeout(() => setStatus(''), 6000)
        }
      )
  }

  const whatsappUrl = `https://wa.me/918509187746?text=${encodeURIComponent(
    `Hi Arpan! I saw your portfolio and would like to discuss: ${formData.subject || 'a collaboration opportunity'}`
  )}`

  const socialChannels = [
    {
      label: 'WhatsApp',
      href: whatsappUrl,
      icon: MessageSquare,
      external: true
    },
    {
      label: 'GitHub',
      href: personalInfo.social.github,
      icon: Github,
      external: true
    },
    {
      label: 'LinkedIn',
      href: personalInfo.social.linkedin,
      icon: Linkedin,
      external: true
    },
    {
      label: 'Call',
      href: `tel:${personalInfo.contact.phone.replace(/\s+/g, '')}`,
      icon: Phone,
      external: false
    }
  ]

  return (
    <motion.div
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 sm:space-y-12"
    >
      {/* ─────────────────────────────────────────────────────────────
         MINIMAL EDITORIAL HEADER
         ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--border)]">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)]">
            <span className="w-4 h-px bg-[var(--accent)]" />
            <span>Contact</span>
          </div>
          <h1
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[var(--text-primary)] leading-[1.08]"
          >
            Let&apos;s build something meaningful.
          </h1>
          <p className="font-body text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Open to AI/ML &amp; full-stack engineering roles, research collaborations, and select consulting.
          </p>
        </div>

        {/* Clean Local Time & Location Pill */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] font-mono text-xs text-[var(--text-secondary)] self-start md:self-auto shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={13} className="text-[var(--text-tertiary)]" />
            <span>India</span>
          </span>
          <span className="w-px h-3 bg-[var(--border)]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <Clock size={13} className="text-[var(--text-tertiary)]" />
            <span>{kolkataTime || '--:--'} IST</span>
          </span>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
         MAIN ASYMMETRIC GRID: PORTRAIT & CHANNELS (5) | FORM (7)
         ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

        {/* Left Column: Interactive B&W -> Color Portrait + Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-5">

          {/* Interactive Portrait Card (B&W by default, Color on Hover/Tap) */}
          <div
            onClick={() => setIsPortraitColor((prev) => !prev)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setIsPortraitColor((prev) => !prev)
              }
            }}
            aria-label="Arpan Pramanik portrait — hover or press to toggle color"
            className="group relative aspect-[4/4.2] w-full rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] cursor-pointer select-none shadow-sm"
          >
            <img
              src="/myimage.jpeg"
              alt="Arpan Pramanik"
              className={`w-full h-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:contrast-100 ${
                isPortraitColor ? 'grayscale-0 contrast-100 scale-[1.02]' : 'grayscale contrast-[1.08]'
              }`}
            />

            {/* Subtle Architectural Vignette & Bottom Caption Scrim */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none transition-opacity duration-500"
              aria-hidden="true"
            />

            {/* Minimal Corner Frame Accent */}
            <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-wider uppercase text-white/80 transition-opacity duration-300 group-hover:opacity-0">
              Monochrome
            </div>

            {/* Portrait Caption */}
            <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-display font-bold text-lg sm:text-xl text-white tracking-tight leading-tight">
                  Arpan Pramanik
                </p>
                <p className="font-mono text-[11px] text-zinc-300 mt-1 tracking-wide">
                  AI/ML &amp; Full-Stack Engineer
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-zinc-200 shrink-0">
                Reply &lt; 24h
              </span>
            </div>
          </div>

          {/* Streamlined Direct Channels Card */}
          <div className="p-5 sm:p-6 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] space-y-4">
            {/* Primary Email Row */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
                  Direct Email
                </span>
                <a
                  href={`mailto:${personalInfo.contact.email}`}
                  className="font-mono text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:underline truncate block"
                >
                  {personalInfo.contact.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] hover:border-[var(--text-primary)] text-[var(--text-primary)] font-mono text-[11px] font-medium flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                title="Copy Email Address"
              >
                {copiedEmail ? (
                  <>
                    <Check size={13} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Clean 2x2 Action Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {socialChannels.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="group/link px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 hover:bg-[var(--bg-secondary)] hover:border-[var(--text-primary)] transition-all flex items-center justify-between text-xs font-medium text-[var(--text-primary)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon size={14} className="text-[var(--text-secondary)] group-hover/link:text-[var(--text-primary)] transition-colors" />
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-[var(--text-tertiary)] group-hover/link:text-[var(--text-primary)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
                    />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Clean, Breathable Contact Form (7 cols) */}
        <div className="lg:col-span-7 flex">
          <div className="w-full p-6 sm:p-8 lg:p-10 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] flex flex-col justify-between space-y-6">

            {/* Quick Topic Pills */}
            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-tertiary)]">
                Quick Topic
              </span>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_PRESETS.map((preset) => {
                  const isActive = activePreset === preset.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePresetSelect(preset)}
                      className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                          : 'border-[var(--border)] bg-[var(--bg-secondary)]/60 text-[var(--text-secondary)] hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Form */}
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-body text-xs font-medium mb-2 text-[var(--text-secondary)]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Vance"
                      className="w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:border-[var(--text-primary)] bg-[var(--bg-secondary)]/70 text-[var(--text-primary)] border-[var(--border)] placeholder:text-[var(--text-tertiary)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-body text-xs font-medium mb-2 text-[var(--text-secondary)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:border-[var(--text-primary)] bg-[var(--bg-secondary)]/70 text-[var(--text-primary)] border-[var(--border)] placeholder:text-[var(--text-tertiary)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-body text-xs font-medium mb-2 text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="AI Agent Architecture / Full-Stack Role"
                    className="w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:border-[var(--text-primary)] bg-[var(--bg-secondary)]/70 text-[var(--text-primary)] border-[var(--border)] placeholder:text-[var(--text-tertiary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-body text-xs font-medium mb-2 text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    ref={messageInputRef}
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share a brief overview of your project, role, or idea..."
                    className="w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:border-[var(--text-primary)] bg-[var(--bg-secondary)]/70 text-[var(--text-primary)] border-[var(--border)] placeholder:text-[var(--text-tertiary)] resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Status Feedback + Submit */}
              <div className="space-y-3 pt-1">
                <div aria-live="polite" role="status">
                  {status === 'success' && (
                    <div className="p-3.5 rounded-xl border font-mono text-xs border-[var(--border-hover)] text-[var(--text-primary)] bg-[var(--bg-secondary)] flex items-center gap-2">
                      <Check size={15} />
                      <span>Message sent successfully. I&apos;ll get back to you within 24 hours.</span>
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl border font-mono text-xs border-red-500/40 text-red-400 bg-red-500/10 flex items-center justify-between gap-2">
                      <span>Could not send message. Please email {personalInfo.contact.email} directly.</span>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="underline text-[10px] uppercase font-mono shrink-0"
                      >
                        Copy
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:opacity-90 active:scale-[0.99] disabled:opacity-50"
                  style={{
                    background: 'var(--text-primary)',
                    color: 'var(--bg-primary)'
                  }}
                >
                  {status === 'sending' ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </motion.div>
  )
}

export default Contact
