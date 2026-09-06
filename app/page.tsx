'use client'

import { useState } from 'react'
import { ArrowDownRight, ArrowRight, Check, ChevronDown, Menu, X } from 'lucide-react'

const projects = [
  { title: 'The Palm Residence', location: 'New Cairo', category: 'Full Renovation', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Warmth in Zamalek', location: 'Zamalek', category: 'Living Spaces', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
  { title: 'A Quiet Kitchen', location: 'Maadi', category: 'Kitchens', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85' },
  { title: 'The Limestone Bath', location: 'Sheikh Zayed', category: 'Bathrooms', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85' },
]
const categories = ['All', 'Kitchens', 'Bathrooms', 'Living Spaces', 'Full Renovation']
const services = [
  ['01', 'KITCHEN RENOVATION', 'Custom kitchen transformations that make everyday rituals feel considered.'],
  ['02', 'BATHROOM RENOVATION', 'Modern, functional bathrooms with a quietly luxurious point of view.'],
  ['03', 'INTERIOR REMODELING', 'Complete interior upgrades, from first sketch to final finish.'],
  ['04', 'FULL HOME RENOVATION', 'End-to-end transformation for homes ready for a new chapter.'],
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [slider, setSlider] = useState(52)
  const [simulating, setSimulating] = useState(false)
  const [simulationStep, setSimulationStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const visibleProjects = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const runSimulation = () => {
    setSimulating(true); setSimulationStep(0)
    let step = 0
    const timer = setInterval(() => { step += 1; setSimulationStep(step); if (step >= 5) { clearInterval(timer); setSimulating(false) } }, 650)
  }
  async function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError('')
    const form = new FormData(event.currentTarget)
    const payload = Object.fromEntries(form.entries())
    try {
      const url = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'https://omarasaro.app.n8n.cloud/webhook-test/nova-renovations/lead'
      if (url) { const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payload, projectType: 'Residential', location: 'Cairo', source: 'nova-renovations-website', submittedAt: new Date().toISOString() }) }); if (!response.ok) throw new Error('Request failed') }
      await new Promise((resolve) => setTimeout(resolve, 800)); setSubmitted(true)
    } catch { setError('Something went wrong. Please try again or email hello@nova.example.') } finally { setLoading(false) }
  }
  const simLabels = ['New Lead', 'Processing', 'Qualified', 'CRM Created', 'Team Notified']

  return <main className="site-shell">
    <header className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
      <a href="#top" className="wordmark" aria-label="NOVA home">NOVA<span>.</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{['Projects', 'Services', 'Process', 'About'].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
      <a className="nav-cta" href="#quote">Request a Quote <ArrowRight size={15} /></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{['Projects', 'Services', 'Process', 'About'].map((item) => <a key={item} onClick={() => setMenuOpen(false)} href={`#${item.toLowerCase()}`}>{item}<ArrowDownRight size={19} /></a>)}<a onClick={() => setMenuOpen(false)} href="#quote">Request a Quote <ArrowRight size={18} /></a></nav>}
    </header>

    <section id="top" className="hero section-wrap">
      <div className="hero-copy"><p className="eyebrow">HOME RENOVATION · CAIRO</p><h1>Spaces designed<br />for the way <em>you live.</em></h1><p className="hero-intro">Premium renovation and remodeling for kitchens, bathrooms, interiors, and complete homes.</p><div className="hero-actions"><a className="button button-dark" href="#quote">Request a Project Quote <ArrowRight size={16} /></a><a className="text-link" href="#projects">Explore Our Work <ArrowDownRight size={17} /></a></div></div>
      <div className="hero-image image-frame"><div className="image-label">ILLUSTRATIVE DEMO / 01</div></div>
      <div className="hero-foot"><span>Est. 2014</span><span className="line" /><span>Homes with intention</span><span className="hero-scroll">Scroll to explore <ArrowDownRight size={15} /></span></div>
    </section>

    <section id="projects" className="section-wrap projects-section"><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Selected<br /><em>transformations.</em></h2></div><p className="section-note">A collection of spaces made more useful, more personal, and more your own.</p></div><div className="filter-row" role="tablist" aria-label="Project categories">{categories.map((cat) => <button key={cat} className={filter === cat ? 'active' : ''} onClick={() => setFilter(cat)} role="tab" aria-selected={filter === cat}>{cat}</button>)}</div><div className="project-grid">{visibleProjects.map((project, index) => <article className={`project-card project-${index}`} key={project.title}><div className="project-image" style={{ backgroundImage: `url(${project.image})` }}><span>ILLUSTRATIVE DEMO</span><ArrowUpRight /></div><div className="project-meta"><div><h3>{project.title}</h3><p>{project.location} · {project.category}</p></div><ArrowRight size={18} /></div></article>)}</div></section>

    <section className="section-wrap transformation"><div className="section-heading"><div><p className="eyebrow">THE SHIFT</p><h2>From outdated<br /><em>to exceptional.</em></h2></div><p className="section-note">Drag the line to see how a thoughtful point of view changes everything.</p></div><div className="before-after" style={{ '--split': `${slider}%` } as React.CSSProperties}><div className="after-image" /><div className="before-image" /><div className="split-handle" aria-hidden="true"><span><ChevronDown size={15} /></span><i /><span><ChevronDown size={15} /></span></div><span className="ba-label before-label">BEFORE</span><span className="ba-label after-label">AFTER</span><input aria-label="Before and after comparison" type="range" min="0" max="100" value={slider} onChange={(e) => setSlider(Number(e.target.value))} /></div></section>

    <section id="services" className="section-wrap services-section"><div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2>Made for<br /><em>living well.</em></h2></div></div><div className="service-list">{services.map(([number, title, desc]) => <article key={number} className="service-row"><span className="service-number">{number}</span><h3>{title}</h3><p>{desc}</p><ArrowUpRight size={20} /></article>)}</div></section>

    <section id="about" className="principles section-wrap"><div><p className="eyebrow">THE NOVA WAY</p><h2>Built around<br /><em>your vision.</em></h2></div><div className="principle-grid">{[['DETAIL', 'Every material and finish is considered.'], ['CRAFT', 'Quality execution from concept to completion.'], ['CLARITY', 'A transparent process from first conversation to final handoff.']].map(([title, desc]) => <div key={title} className="principle"><span className="principle-mark">+</span><h3>{title}</h3><p>{desc}</p></div>)}</div></section>

    <section id="process" className="process-section"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">HOW IT WORKS</p><h2>A clear path<br /><em>forward.</em></h2></div></div><div className="process-grid">{[['01', 'DISCOVER', 'Tell us about your project.'], ['02', 'PLAN', 'We define scope, materials, and direction.'], ['03', 'BUILD', 'Our team transforms the space.'], ['04', 'COMPLETE', 'Final inspection and handoff.']].map(([number, title, desc]) => <div className="process-step" key={number}><span>{number}</span><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>

    <section className="automation section-wrap"><div className="automation-intro"><p className="eyebrow">FLOWGRID AUTOMATION DEMO</p><h2>A better way to<br /><em>request a renovation.</em></h2><p>Behind the website, every inquiry enters an automated lead-management system.</p><button className="button button-light" onClick={runSimulation} disabled={simulating}>{simulating ? 'Simulating...' : 'Simulate a New Lead'} <ArrowRight size={16} /></button></div><div className="workflow"><div className="workflow-line" />{simLabels.map((label, index) => <div className={`workflow-node ${simulationStep >= index + 1 ? 'complete' : ''} ${simulationStep === index + 1 ? 'current' : ''}`} key={label}><span>{simulationStep > index ? <Check size={15} /> : <i />}</span><div><b>{label}</b><small>{index === 0 ? 'QUOTE REQUEST' : index === 1 ? 'AUTOMATED CHECK' : index === 2 ? 'LEAD SCORE 85' : index === 3 ? 'CRM SYNC' : 'INTERNAL ALERT'}</small></div></div>)}</div><div className="lead-status"><p>LEAD STATUS</p><strong>{simulationStep >= 5 ? 'HOT LEAD' : 'READY TO RUN'}</strong><div className="status-detail"><span>Score</span><b>{simulationStep >= 3 ? '85/100' : '—'}</b><span>Service</span><b>{simulationStep >= 3 ? 'Kitchen Renovation' : '—'}</b><span>Notification</span><b>{simulationStep >= 5 ? '✓ Sent' : '—'}</b></div><small>Frontend simulation only. No real lead is created.</small></div></section>

    <section id="quote" className="quote-section section-wrap"><div className="quote-heading"><p className="eyebrow">START A CONVERSATION</p><h2>Tell us what<br /><em>you're building.</em></h2><p>Share a few details and we’ll help you turn an idea into a plan.</p></div>{submitted ? <div className="success-card"><span><Check /></span><h3>Request received.</h3><p>This is an illustrative demo. In production, this form connects directly to the FlowGrid automation pipeline.</p><a href="#top" className="text-link">Back to top <ArrowRight size={16} /></a></div> : <form className="quote-form" onSubmit={submitForm}><div className="form-grid"><label>Name<input required name="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" placeholder="you@example.com" /></label><label>Phone<input required type="tel" name="phone" placeholder="Your phone number" /></label><label>Service<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(([, title]) => <option key={title}>{title.toLowerCase().replace(' renovation', ' renovation')}</option>)}</select></label><label>Budget<select required name="budget" defaultValue=""><option value="" disabled>Choose a range</option><option>Under $5K</option><option>$5K–$10K</option><option>$10K–$25K</option><option>$25K+</option></select></label><label>Timeline<select required name="timeline" defaultValue=""><option value="" disabled>Choose a timeline</option><option>ASAP</option><option>1–3 months</option><option>3–6 months</option><option>6+ months</option></select></label><label className="full">Project details<textarea required name="message" rows={4} placeholder="Tell us about your space, what you’re imagining, and where you are in the process." /></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark form-submit" disabled={loading}>{loading ? 'Sending request...' : 'Request My Project Quote'} <ArrowRight size={16} /></button></form>}</section>

    <section className="closing section-wrap"><p className="eyebrow">LET’S MAKE ROOM</p><h2>Your next space<br /><em>starts here.</em></h2><p>Tell us what you're imagining. We'll help you turn it into a plan.</p><a href="#quote" className="button button-light">Request a Project Quote <ArrowRight size={16} /></a></section>
    <footer className="footer section-wrap"><div><a href="#top" className="wordmark">NOVA<span>.</span></a><p>Premium Home Renovation<br />& Remodeling</p></div><div className="footer-links"><a href="#projects">Projects</a><a href="#services">Services</a><a href="#process">Process</a><a href="#quote">Contact</a></div><p className="demo-label">ILLUSTRATIVE DEMO<br />BUILT BY FLOWGRID STUDIO</p></footer>
  </main>
}

function ArrowUpRight({ size = 19 }: { size?: number }) { return <ArrowRight className="arrow-up-right" size={size} /> }

function Plus() { return <span>+</span> }

function Minus() { return <span>−</span> }
