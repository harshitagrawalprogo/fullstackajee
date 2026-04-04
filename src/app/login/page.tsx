'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Bot, ArrowRight, Eye, EyeOff } from 'lucide-react'
import dynamic from 'next/dynamic'

const OrbBackground = dynamic(() => import('@/components/OrbBackground'), { ssr: false })

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            window.location.href = '/dashboard'
        }, 1500)
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>

            {/* LEFT — 3D Orb */}
            <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <OrbBackground />

                {/* Text overlay on orb side */}
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                        <div style={{ background: 'var(--accent)', padding: '8px' }}>
                            <Bot size={18} color="#000" strokeWidth={2.5} />
                        </div>
                        <span style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>AGENTFORGE</span>
                    </div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1rem', lineHeight: 1.1 }}>
                        Your AI agents<br />
                        <span style={{ color: 'var(--accent)' }}>await you.</span>
                    </h2>
                    <p className="mono" style={{ color: 'var(--text2)', fontSize: '0.85rem', maxWidth: '300px', lineHeight: 1.6 }}>
                        Sign in to manage your agents, upload documents, and deploy intelligent chatbots.
                    </p>


                </div>
            </div>

            {/* RIGHT — Login Form */}
            <div style={{
                width: '480px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '3rem',
                borderLeft: '1px solid var(--border)',
                background: 'var(--surface)',
                position: 'relative',
                zIndex: 1,
            }}>

                {/* Header */}
                <div style={{ marginBottom: '2.5rem' }}>
                    <div className="badge badge-green" style={{ marginBottom: '1rem' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
                        Secure login
                    </div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                        Welcome back
                    </h1>
                    <p style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>
                        Don't have an account?{' '}
                        <Link href="/signup" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
                            Sign up free
                        </Link>
                    </p>
                </div>

                {/* Form */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                    {/* Email */}
                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                            Email
                        </label>
                        <input
                            className="input"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="you@company.com"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                Password
                            </label>
                            <a href="#" style={{ fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'none' }}>
                                Forgot password?
                            </a>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <input
                                className="input"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                style={{ paddingRight: '3rem' }}
                                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                            />
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        className="btn-accent"
                        onClick={handleSubmit}
                        style={{ width: '100%', padding: '0.875rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '0.5rem' }}
                    >
                        {loading ? (
                            <span className="mono" style={{ fontSize: '0.8rem' }}>Signing in...</span>
                        ) : (
                            <><span>Sign in</span><ArrowRight size={16} /></>
                        )}
                    </button>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '0.5rem 0' }}>
                        <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text3)' }}>or continue with</span>
                        <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                    </div>

                    {/* OAuth buttons */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        {['Google', 'GitHub'].map(provider => (
                            <button key={provider} className="btn-ghost" style={{ padding: '0.75rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                {provider === 'Google' ? '🔵' : '⚫'} {provider}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <p className="mono" style={{ fontSize: '0.7rem', color: 'var(--text3)', marginTop: '2rem', textAlign: 'center', lineHeight: 1.6 }}>
                    By signing in you agree to our{' '}
                    <a href="#" style={{ color: 'var(--text2)' }}>Terms</a> and{' '}
                    <a href="#" style={{ color: 'var(--text2)' }}>Privacy Policy</a>
                </p>
            </div>
        </div>
    )
}