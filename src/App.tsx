import React, { useState, useEffect } from 'react'

/* ─────────────────────────────────────────────
   Image paths (served from /public/images/)
───────────────────────────────────────────── */
const IMG = {
  hero:         '/images/aa-ojoshede-logo.jpeg',
  businessFlyer:'/images/business-flyer.jpeg',
  weddingFlyer: '/images/wedding-flyer.jpeg',
  logoDesign:   '/images/logo-design.jpeg',
  idCardDesign: '/images/id-card-design.jpeg',
  idCardPrint:  '/images/id-card-printing.jpeg',
}

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface Service {
  id: string
  title: string
  tagline: string
  description: string
  features: string[]
  image: string
  badge?: string
}

interface ExtraService {
  icon: string
  title: string
  description: string
}

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const services: Service[] = [
  {
    id: 'wedding-flyer',
    title: 'Wedding Flyer Design',
    tagline: 'Where Love Meets Art',
    badge: 'Most Popular',
    description:
      'We craft elegant, romantic, and modern wedding invitation flyers that capture the essence of your special day. Every design is tailored to reflect the couple\'s unique story — from colour palettes and typography to layout and imagery.',
    features: [
      'Custom typography & colour themes',
      'Elegant and modern visual layouts',
      'Both digital and print-ready formats',
      'Multiple revision rounds included',
      'Fast 24–48 hour turnaround',
      'High-resolution output (300 DPI+)',
    ],
    image: IMG.weddingFlyer,
  },
  {
    id: 'logo-design',
    title: 'Logo Design',
    tagline: 'Your Brand, Perfectly Defined',
    description:
      'A great logo is the cornerstone of any brand identity. We design clean, memorable, and versatile logos for businesses, brands, startups, and organisations — ensuring your mark stands out across every medium.',
    features: [
      'Custom concept development',
      'Multiple design concepts provided',
      'Scalable vector formats (SVG, AI, EPS)',
      'Full colour & monochrome versions',
      'Brand style guide included',
      'Unlimited revisions until satisfied',
    ],
    image: IMG.logoDesign,
  },
  {
    id: 'business-flyer',
    title: 'Business Flyer Design',
    tagline: 'Promote Boldly, Convert Easily',
    description:
      'High-impact business flyers designed to grab attention and communicate your message clearly. Whether advertising a product launch, event, sale, or service — our designs are crafted to drive results.',
    features: [
      'Eye-catching promotional layouts',
      'Brand-consistent design language',
      'Suitable for print & digital distribution',
      'Social media optimised versions',
      'Corporate & event flyer formats',
      'Delivered in PDF, JPEG & PNG',
    ],
    image: IMG.businessFlyer,
  },
  {
    id: 'id-card-design',
    title: 'ID Card Design',
    tagline: 'Professional Identity, Every Time',
    description:
      'We design professional, modern ID cards for schools, companies, hospitals, events, and organisations. Our layouts include front and back card designs with all essential information fields, barcodes, and branding elements.',
    features: [
      'Front & back card layout design',
      'Corporate, school & event ID cards',
      'Barcode / QR code integration',
      'Photo placement & custom fields',
      'Standard CR80 card dimensions',
      'Print-ready high-resolution files',
    ],
    image: IMG.idCardDesign,
  },
  {
    id: 'id-card-printing',
    title: 'ID Card Printing',
    tagline: 'Quality You Can Hold in Your Hands',
    description:
      'Beyond design, we offer professional physical ID card printing using premium materials and state-of-the-art printing equipment. Get durable, high-quality printed cards delivered with sharp colour accuracy and a professional finish.',
    features: [
      'PVC card substrate — durable & long-lasting',
      'Glossy & matte finish options',
      'Full-colour double-sided printing',
      'Lamination for extra protection',
      'Bulk printing at competitive rates',
      'Fast production & delivery turnaround',
    ],
    image: IMG.idCardPrint,
  },
]

const extraServices: ExtraService[] = [
  {
    icon: '🖼️',
    title: 'Banner & Billboard Design',
    description:
      'Large-format banners, roll-ups, and billboards crafted for maximum visual impact at events, storefronts, and exhibitions.',
  },
  {
    icon: '📦',
    title: 'Product Packaging Design',
    description:
      'Creative and functional packaging designs for retail products, gift boxes, food items, and branded merchandise.',
  },
  {
    icon: '📱',
    title: 'Social Media Graphics',
    description:
      'Consistent, brand-aligned graphics for Instagram, Facebook, Twitter/X, LinkedIn, and other digital platforms.',
  },
  {
    icon: '📋',
    title: 'Letterhead & Stationery',
    description:
      'Complete corporate stationery kits including letterheads, envelopes, compliment slips, and business cards.',
  },
  {
    icon: '🗓️',
    title: 'Calendar & Diary Design',
    description:
      'Custom branded calendars and diaries for corporate gifts, promotional campaigns, and personal use.',
  },
  {
    icon: '🎓',
    title: 'Certificate & Award Design',
    description:
      'Prestigious certificate, award, and diploma designs for schools, corporations, and recognition programmes.',
  },
]

const navLinks = [
  { label: 'Home',         href: '#hero' },
  { label: 'Services',     href: '#services' },
  { label: 'Wedding Flyer',href: '#wedding-flyer' },
  { label: 'Logo Design',  href: '#logo-design' },
  { label: 'ID Cards',     href: '#id-card-design' },
  { label: 'Contact',      href: '#contact' },
]

/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="
      ">
        {/* Brand */}
        <a className="navbar__brand" href="#hero" onClick={e => { e.preventDefault(); handleNav('#hero') }}>
          <img src={IMG.hero} alt="AA Ojoshede logo" className="navbar__logo-img" />
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">AA Ojoshede</span>
            <span className="navbar__brand-sub">Graphic Designer</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="navbar__links">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__link"
                onClick={e => { e.preventDefault(); handleNav(link.href) }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="btn btn--primary navbar__cta"
          onClick={e => { e.preventDefault(); handleNav('#contact') }}
        >
          Get a Quote
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`navbar__drawer${menuOpen ? ' navbar__drawer--open' : ''}`}>
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            className="navbar__drawer-link"
            onClick={e => { e.preventDefault(); handleNav(link.href) }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn--primary navbar__drawer-cta"
          onClick={e => { e.preventDefault(); handleNav('#contact') }}
        >
          Get a Quote
        </a>
      </div>
    </nav>
  )
}

/* ── Hero ── */
function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero__bg-overlay" />
      <div className="hero__content container">
        <div className="hero__text">
          <p className="hero__eyebrow">Professional Graphic Design Services</p>
          <h1 className="hero__title">
            Creativity That
            <span className="hero__title--accent"> Speaks </span>
            For Your Brand
          </h1>
          <p className="hero__subtitle">
            From elegant wedding flyers and bold business graphics to sleek
            logo identities and professional ID cards — we deliver designs
            that make a lasting impression.
          </p>
          <div className="hero__actions">
            <button
              className="btn btn--primary btn--lg"
              onClick={() => handleScroll('#services')}
            >
              Explore Services
            </button>
            <button
              className="btn btn--outline btn--lg"
              onClick={() => handleScroll('#contact')}
            >
              Contact Us
            </button>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">500+</span>
              <span className="hero__stat-label">Projects Delivered</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">200+</span>
              <span className="hero__stat-label">Happy Clients</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-number">5+</span>
              <span className="hero__stat-label">Years Experience</span>
            </div>
          </div>
        </div>

        <div className="hero__image-wrap">
          <div className="hero__image-ring" />
          <img
            src={IMG.hero}
            alt="AA Ojoshede — Graphic Designer"
            className="hero__image"
          />
          <div className="hero__badge hero__badge--top">
            <span>⭐</span> Top Rated Designer
          </div>
          <div className="hero__badge hero__badge--bottom">
            <span>✅</span> Quality Guaranteed
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-hint" onClick={() => handleScroll('#services')}>
        <span>Scroll to explore</span>
        <div className="hero__scroll-arrow" />
      </div>
    </section>
  )
}

/* ── Services Overview ── */
function ServicesOverview() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="section section--light">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            Comprehensive graphic design solutions crafted with precision,
            creativity, and a deep understanding of your brand's needs.
          </p>
        </div>

        <div className="overview-grid">
          {services.map(s => (
            <button
              key={s.id}
              className="overview-card"
              onClick={() => handleScroll(`#${s.id}`)}
            >
              <div className="overview-card__img-wrap">
                <img src={s.image} alt={s.title} className="overview-card__img" />
                {s.badge && <span className="overview-card__badge">{s.badge}</span>}
              </div>
              <div className="overview-card__body">
                <h3 className="overview-card__title">{s.title}</h3>
                <p className="overview-card__tagline">{s.tagline}</p>
                <span className="overview-card__cta">Learn More →</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Individual Service Section ── */
interface ServiceSectionProps {
  service: Service
  reverse?: boolean
}

function ServiceSection({ service, reverse = false }: ServiceSectionProps) {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id={service.id} className={`section service-section${reverse ? ' service-section--reverse' : ''}`}>
      <div className="container">
        <div className="service-section__grid">
          {/* Image */}
          <div className="service-section__img-col">
            <div className="service-section__img-frame">
              {service.badge && (
                <span className="service-section__badge">{service.badge}</span>
              )}
              <img
                src={service.image}
                alt={service.title}
                className="service-section__img"
              />
            </div>
          </div>

          {/* Content */}
          <div className="service-section__content">
            <p className="section-eyebrow">{service.tagline}</p>
            <h2 className="section-title section-title--left">{service.title}</h2>
            <p className="service-section__desc">{service.description}</p>

            <ul className="service-section__features">
              {service.features.map((f, i) => (
                <li key={i} className="service-section__feature">
                  <span className="service-section__check">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="service-section__actions">
              <button
                className="btn btn--primary"
                onClick={() => handleScroll('#contact')}
              >
                Order This Service
              </button>
              <button
                className="btn btn--ghost"
                onClick={() => handleScroll('#contact')}
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── More Services ── */
function MoreServices() {
  return (
    <section id="more-services" className="section section--dark">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow section-eyebrow--gold">And Much More</p>
          <h2 className="section-title section-title--white">
            Additional Graphic Design Services
          </h2>
          <p className="section-subtitle section-subtitle--muted">
            Beyond our core offerings, we provide a full spectrum of
            professional design solutions to meet every creative need.
          </p>
        </div>

        <div className="extra-grid">
          {extraServices.map((es, i) => (
            <div key={i} className="extra-card">
              <div className="extra-card__icon">{es.icon}</div>
              <h3 className="extra-card__title">{es.title}</h3>
              <p className="extra-card__desc">{es.description}</p>
            </div>
          ))}
        </div>

        <div className="more-services__cta">
          <p>Have a custom project in mind? We love unique challenges.</p>
          <a
            href="#contact"
            className="btn btn--primary btn--lg"
            onClick={e => {
              e.preventDefault()
              const el = document.querySelector('#contact')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── Why Choose Us ── */
function WhyUs() {
  const points = [
    { icon: '🎨', title: 'Creative Excellence', desc: 'Every design is crafted with artistic precision and professional standards that elevate your brand.' },
    { icon: '⚡', title: 'Fast Turnaround', desc: 'We respect your deadlines. Most projects are completed within 24–72 hours without compromising quality.' },
    { icon: '🔄', title: 'Unlimited Revisions', desc: 'Your satisfaction is our priority. We revise until you are completely happy with the final result.' },
    { icon: '💎', title: 'Premium Quality', desc: 'High-resolution, print-ready files delivered in all major formats — ready for both digital and physical use.' },
    { icon: '💬', title: 'Dedicated Support', desc: 'Direct communication throughout the project. We\'re available to answer questions and provide updates.' },
    { icon: '💰', title: 'Affordable Pricing', desc: 'Professional quality at prices that work for startups, SMEs, and large organisations alike.' },
  ]

  return (
    <section className="section section--light why-us">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Why Work With Us</p>
          <h2 className="section-title">The AA Ojoshede Difference</h2>
          <p className="section-subtitle">
            We combine creative talent with professional discipline to deliver
            designs that exceed expectations every single time.
          </p>
        </div>

        <div className="why-grid">
          {points.map((p, i) => (
            <div key={i} className="why-card">
              <div className="why-card__icon">{p.icon}</div>
              <h3 className="why-card__title">{p.title}</h3>
              <p className="why-card__desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Process ── */
function Process() {
  const steps = [
    { num: '01', title: 'Brief & Requirements', desc: 'Share your project details, brand guidelines, preferences, and any reference materials.' },
    { num: '02', title: 'Concept & Design', desc: 'Our designer develops initial concepts tailored to your brief using professional tools.' },
    { num: '03', title: 'Review & Revise', desc: 'You review the draft and provide feedback. We refine until the design is perfect.' },
    { num: '04', title: 'Final Delivery', desc: 'Receive all final files in high-resolution, print-ready formats ready for immediate use.' },
  ]

  return (
    <section className="section process">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">How It Works</p>
          <h2 className="section-title">Our Design Process</h2>
          <p className="section-subtitle">
            A streamlined, client-focused workflow that ensures clarity,
            quality, and satisfaction at every stage.
          </p>
        </div>

        <div className="process-steps">
          {steps.map((s, i) => (
            <div key={i} className="process-step">
              <div className="process-step__num">{s.num}</div>
              {i < steps.length - 1 && <div className="process-step__connector" />}
              <div className="process-step__body">
                <h3 className="process-step__title">{s.title}</h3>
                <p className="process-step__desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Testimonials ── */
function Testimonials() {
  const reviews = [
    { name: 'Fatima A.', role: 'Bride, Wedding Client', text: 'The wedding flyer AA Ojoshede designed for us was absolutely stunning. Guests kept complimenting how beautiful and elegant it looked. Highly recommend!', rating: 5 },
    { name: 'Ibrahim K.', role: 'Business Owner', text: 'My company logo now perfectly represents our brand. The design process was smooth, revisions were handled quickly, and the final result exceeded my expectations.', rating: 5 },
    { name: 'Mrs. Adaeze O.', role: 'School Administrator', text: 'We ordered ID cards for all our students and staff. The design was clean, the printing quality was excellent, and delivery was on time. Will use again.', rating: 5 },
    { name: 'Emmanuel T.', role: 'Event Organiser', text: 'The business flyer drove real attendance to our event. Eye-catching, professional, and delivered within hours. Fantastic service from start to finish.', rating: 5 },
  ]

  return (
    <section className="section section--light testimonials">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Client Testimonials</p>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Real feedback from clients who trusted us with their design needs.
          </p>
        </div>

        <div className="testimonial-grid">
          {reviews.map((r, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-card__stars">
                {'★'.repeat(r.rating)}
              </div>
              <p className="testimonial-card__text">"{r.text}"</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="testimonial-card__name">{r.name}</p>
                  <p className="testimonial-card__role">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Contact ── */
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="section-title">Start Your Project Today</h2>
          <p className="section-subtitle">
            Ready to bring your vision to life? Reach out and let's create
            something remarkable together.
          </p>
        </div>

        <div className="contact__grid">
          {/* Info panel */}
          <div className="contact__info">
            <h3 className="contact__info-title">Contact Information</h3>
            <p className="contact__info-sub">
              Reach out through any of the channels below — we respond promptly.
            </p>

            <ul className="contact__details">
              <li className="contact__detail-item">
                <span className="contact__detail-icon">📧</span>
                <div>
                  <p className="contact__detail-label">Email Address</p>
                  <a href="mailto:abdulrasheedaliyu49@gmail.com" className="contact__detail-value">
                    abdulrasheedaliyu49@gmail.com
                  </a>
                </div>
              </li>
              <li className="contact__detail-item">
                <span className="contact__detail-icon">🌐</span>
                <div>
                  <p className="contact__detail-label">Website</p>
                  <a
                    href="https://www.aaojoshedegraphicdesign.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__detail-value"
                  >
                    www.aaojoshedegraphicdesign.com
                  </a>
                </div>
              </li>
              <li className="contact__detail-item">
                <span className="contact__detail-icon">📞</span>
                <div>
                  <p className="contact__detail-label">Phone / WhatsApp</p>
                  <a href="tel:+2348106506051" className="contact__detail-value">
                    +234 810 650 6051
                  </a>
                </div>
              </li>
            </ul>

            <div className="contact__social">
              <p className="contact__social-label">Follow Our Work</p>
              <div className="contact__social-links">
                <a href="https://wa.me/2348106506051" target="_blank" rel="noopener noreferrer" className="contact__social-btn" aria-label="WhatsApp">
                  💬 WhatsApp
                </a>
                <a href="mailto:abdulrasheedaliyu49@gmail.com" className="contact__social-btn" aria-label="Email">
                  ✉️ Email
                </a>
              </div>
            </div>

            <div className="contact__availability">
              <span className="contact__avail-dot" />
              <span>Available Mon–Sat, 8am – 8pm (WAT)</span>
            </div>
          </div>

          {/* Form */}
          <div className="contact__form-wrap">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon">✅</div>
                <h3>Message Received!</h3>
                <p>
                  Thank you for reaching out. We will review your request and
                  get back to you within 24 hours.
                </p>
                <button className="btn btn--primary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <h3 className="contact__form-title">Send Us a Message</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      id="name" name="name" type="text"
                      className="form-input" placeholder="Your full name"
                      value={form.name} onChange={handleChange} required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      id="email" name="email" type="email"
                      className="form-input" placeholder="your@email.com"
                      value={form.email} onChange={handleChange} required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone / WhatsApp</label>
                    <input
                      id="phone" name="phone" type="tel"
                      className="form-input" placeholder="+234 ..."
                      value={form.phone} onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service" className="form-label">Service Required *</label>
                    <select
                      id="service" name="service"
                      className="form-input form-select"
                      value={form.service} onChange={handleChange} required
                    >
                      <option value="">Select a service…</option>
                      <option>Wedding Flyer Design</option>
                      <option>Logo Design</option>
                      <option>Business Flyer Design</option>
                      <option>ID Card Design</option>
                      <option>ID Card Printing</option>
                      <option>Other / Custom Project</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Project Details *</label>
                  <textarea
                    id="message" name="message"
                    className="form-input form-textarea"
                    placeholder="Describe your project, requirements, preferred style, deadline, and any references…"
                    rows={5}
                    value={form.message} onChange={handleChange} required
                  />
                </div>

                <button type="submit" className="btn btn--primary btn--full">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Footer ── */
function Footer() {
  const year = new Date().getFullYear()

  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand-col">
            <div className="footer__brand">
              <img src={IMG.hero} alt="AA Ojoshede logo" className="footer__logo" />
              <span className="footer__brand-name">AA Ojoshede</span>
            </div>
            <p className="footer__brand-desc">
              Professional graphic design services delivered with creativity,
              precision, and passion. Bringing your brand vision to life.
            </p>
            <div className="footer__contact-quick">
              <a href="mailto:abdulrasheedaliyu49@gmail.com" className="footer__contact-link">
                📧 abdulrasheedaliyu49@gmail.com
              </a>
              <a href="tel:+2348106506051" className="footer__contact-link">
                📞 +234 810 650 6051
              </a>
              <a href="https://www.aaojoshedegraphicdesign.com" target="_blank" rel="noopener noreferrer" className="footer__contact-link">
                🌐 www.aaojoshedegraphicdesign.com
              </a>
            </div>
          </div>

          {/* Services links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__links">
              {services.map(s => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="footer__link"
                    onClick={e => { e.preventDefault(); handleScroll(`#${s.id}`) }}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#more-services"
                  className="footer__link"
                  onClick={e => { e.preventDefault(); handleScroll('#more-services') }}
                >
                  More Services
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              {navLinks.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="footer__link"
                    onClick={e => { e.preventDefault(); handleScroll(l.href) }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} AA Ojoshede Graphic Designer. All rights reserved.
          </p>
          <p className="footer__tagline">
            Designed with ❤️ — Quality. Creativity. Professionalism.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   Root App
───────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesOverview />
        {services.map((s, i) => (
          <ServiceSection key={s.id} service={s} reverse={i % 2 !== 0} />
        ))}
        <MoreServices />
        <WhyUs />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
