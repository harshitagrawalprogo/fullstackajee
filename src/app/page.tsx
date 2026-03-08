// src/app/page.tsx
'use client'
import Link from 'next/link'
import { Bot, Zap, Shield, Upload, MessageSquare, BarChart3, ArrowRight, Check } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="grid-bg min-h-screen" style={{ background: 'var(--bg)' }}>

      {/* NAV */}
      <nav style={{ borderBottom: '1px solid var(--border)' }} className="sticky top-0 z-50" >
        <div style={{ backdropFilter: 'blur(20px)', background: 'rgba(8,8,8,0.8)' }}>
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div style={{ background: 'var(--accent)', padding: '6px' }}>
                <Bot size={16} color="#000" strokeWidth={2.5} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.02em' }}>
                AGENTFORGE
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/sign-in">
                <button className="btn-ghost" style={{ padding: '0.5rem 1.25rem' }}>Sign in</button>
              </Link>
              <Link href="/sign-up">
                <button className="btn-accent" style={{ padding: '0.5rem 1.25rem' }}>Get started</button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20">
        <div className="animate-fade-up">
          <div className="badge badge-green mb-6" style={{ display: 'inline-flex' }}>
            <span className="pulse-green" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }}></span>
            Now in beta — free to start
          </div>
        </div>

        <h1 className="animate-fade-up delay-1" style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          maxWidth: '800px',
          marginBottom: '1.5rem'
        }}>
          Build AI agents
          <br />
          <span style={{ color: 'var(--accent)' }} className="text-glow">that know your docs.</span>
        </h1>

        <p className="animate-fade-up delay-2 mono" style={{
          color: 'var(--text2)',
          fontSize: '1.1rem',
          maxWidth: '520px',
          lineHeight: 1.7,
          marginBottom: '2.5rem'
        }}>
          Upload your files. Define a personality. Deploy a custom AI agent
          that answers questions grounded in your actual content.
        </p>

        <div className="animate-fade-up delay-3 flex items-center gap-3 flex-wrap">
          <Link href="/sign-up">
            <button className="btn-accent" style={{ fontSize: '0.95rem', padding: '0.875rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Start building free <ArrowRight size={16} />
            </button>
          </Link>
          <Link href="/dashboard">
            <button className="btn-ghost" style={{ fontSize: '0.95rem', padding: '0.875rem 2rem' }}>
              View demo
            </button>
          </Link>
        </div>

        {/* Stats row */}
        <div className="animate-fade-up delay-4" style={{ marginTop: '4rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {[
            { value: '3', label: 'agents free' },
            { value: '<2s', label: 'response time' },
            { value: '384d', label: 'vector embeddings' },
            { value: '100%', label: 'grounded answers' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent)' }}>{stat.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div style={{ marginBottom: '3rem' }}>
          <p className="mono" style={{ color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            // how it works
          </p>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Three steps to your agent
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1px', background: 'var(--border)' }}>
          {[
            {
              icon: <Upload size={20} />,
              step: '01',
              title: 'Upload your knowledge',
              desc: 'Drop in PDFs, markdown files, or text docs. We chunk and embed everything into a vector database.'
            },
            {
              icon: <Bot size={20} />,
              step: '02',
              title: 'Define the personality',
              desc: 'Give your agent a name, avatar, and system prompt. Make it sound like your brand, not a generic chatbot.'
            },
            {
              icon: <MessageSquare size={20} />,
              step: '03',
              title: 'Deploy and chat',
              desc: 'Test in our playground or embed the agent on your site. Every answer is grounded in your uploaded docs.'
            },
          ].map((f) => (
            <div key={f.step} className="card" style={{ padding: '2rem', background: 'var(--surface)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{ color: 'var(--accent)', padding: '10px', background: 'var(--accent-dim)', border: '1px solid rgba(0,255,136,0.15)' }}>
                  {f.icon}
                </div>
                <span className="mono" style={{ color: 'var(--text3)', fontSize: '0.75rem' }}>{f.step}</span>
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--text2)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* FEATURES GRID */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <p className="mono" style={{ color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              // capabilities
            </p>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '1.5rem', lineHeight: 1.2 }}>
              Everything you need to ship a production agent
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                'RAG-powered answers grounded in your documents',
                'Smart chunking with sentence-level overlap',
                'Streaming responses with typing indicators',
                'Full conversation history',
                'File management dashboard',
                'One-click embed code generation',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }}>
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mock UI preview */}
          <div className="card" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 32, height: 32, background: 'var(--accent-dim)', border: '1px solid rgba(0,255,136,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={16} color="var(--accent)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Support Agent</div>
                <div className="badge badge-green" style={{ fontSize: '0.65rem' }}>● online</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
              <div className="bubble-agent mono" style={{ fontSize: '0.8rem' }}>
                Hi! I'm your support agent. Ask me anything about the product documentation.
              </div>
              <div className="bubble-user mono" style={{ fontSize: '0.8rem', alignSelf: 'flex-end' }}>
                How do I reset my API key?
              </div>
              <div className="bubble-agent mono" style={{ fontSize: '0.8rem' }}>
                To reset your API key, navigate to Settings → API Keys and click "Regenerate". Your old key will be invalidated immediately.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input className="input mono" style={{ fontSize: '0.8rem', flex: 1 }} placeholder="Ask a question..." readOnly />
              <button className="btn-accent" style={{ padding: '0.75rem', flexShrink: 0 }}>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Glow overlay */}
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '60%', height: '40%', background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)', pointerEvents: 'none' }} />
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* PRICING */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="mono" style={{ color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            // pricing
          </p>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Simple, transparent pricing</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          {/* Free */}
          <div className="card" style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>Free</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>$0<span style={{ fontSize: '1rem', color: 'var(--text2)', fontWeight: 400 }}>/mo</span></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {['3 AI agents', '100 messages/month', '500MB file storage', 'Community support'].map(item => (
                <div key={item} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Check size={13} color="var(--accent)" strokeWidth={3} />
                  <span style={{ fontSize: '0.875rem', color: 'var(--text2)' }}>{item}</span>
                </div>
              ))}
            </div>
            <Link href="/sign-up">
              <button className="btn-ghost" style={{ width: '100%' }}>Get started free</button>
            </Link>
          </div>

          {/* Pro */}
          <div className="card card-active" style={{ padding: '2rem', position: 'relative' }}>
            <div className="badge badge-green" style={{ position: 'absolute', top: '1rem', right: '1rem' }}>Popular</div>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem', color: 'var(--accent)' }}>Pro</div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>$29<span style={{ fontSize: '1rem', color: 'var(--text2)', fontWeight: 400 }}>/mo</span></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {['Unlimited agents', 'Unlimited messages', '25GB file storage', 'Analytics dashboard', 'Priority support', 'Custom embed'].map(item => (
                <div key={item} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Check size={13} color="var(--accent)" strokeWidth={3} />
                  <span style={{ fontSize: '0.875rem', color: 'var(--text2)' }}>{item}</span>
                </div>
              ))}
            </div>
            <Link href="/sign-up">
              <button className="btn-accent" style={{ width: '100%' }}>Start Pro trial</button>
            </Link>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* FOOTER */}
      <footer style={{ padding: '2rem 1.5rem' }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ background: 'var(--accent)', padding: '4px' }}>
              <Bot size={12} color="#000" />
            </div>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>AGENTFORGE © 2025</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {['Docs', 'Privacy', 'Terms', 'GitHub'].map(link => (
              <a key={link} href="#" className="mono" style={{ fontSize: '0.75rem', color: 'var(--text3)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseOver={e => (e.target as HTMLElement).style.color = 'var(--accent)'}
                onMouseOut={e => (e.target as HTMLElement).style.color = 'var(--text3)'}
              >{link}</a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  )
}
