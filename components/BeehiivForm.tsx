/**
 * NotionForm.tsx
 * Replaces BeehiivForm. Submits name + email to a Cloudflare Worker proxy,
 * which securely writes to the Notion "AI Nexus Leads" database.
 *
 * ─── SETUP REQUIRED ────────────────────────────────────────────────────────
 * Replace WORKER_URL below with your deployed Cloudflare Worker URL.
 * Example: https://ai-nexus-leads.navneetarya1989.workers.dev
 * Set VITE_TURNSTILE_SITE_KEY in the site build environment. Set the matching
 * TURNSTILE_SECRET only as a Cloudflare Worker secret, never in the frontend.
 * ───────────────────────────────────────────────────────────────────────────
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Mail, CheckCircle, Loader2 } from 'lucide-react';
import { SITE_CONFIG } from '../site-config';

// 👇 Replace this with your Cloudflare Worker URL after deploying it
const WORKER_URL = 'https://ai-nexus-leads.navneetarya1989.workers.dev';
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? '';

// ─────────────────────────────────────────────────────────────────────────────

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

interface TurnstileOptions {
  sitekey: string;
  callback: (token: string) => void;
  'expired-callback': () => void;
  'error-callback': () => void;
  theme: 'auto';
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!turnstileScriptPromise) {
    turnstileScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.addEventListener('load', () => {
        if (window.turnstile) resolve();
        else reject(new Error('Turnstile API was unavailable after loading.'));
      }, { once: true });
      script.addEventListener('error', () => reject(new Error('Turnstile script failed to load.')), { once: true });
      document.head.appendChild(script);
    }).catch((error: unknown) => {
      turnstileScriptPromise = null;
      throw error;
    });
  }
  return turnstileScriptPromise;
}

function TurnstileWidget({
  resetKey,
  onToken,
}: {
  resetKey: number;
  onToken: (token: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) {
      setLoadError('Human verification is not configured. Please contact the site owner.');
      return;
    }

    let active = true;
    void loadTurnstileScript().then(() => {
      if (!active || !containerRef.current || !window.turnstile) return;
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: onToken,
        'expired-callback': () => onToken(''),
        'error-callback': () => {
          onToken('');
          setLoadError('Human verification failed to load. Please try again.');
        },
        theme: 'auto',
      });
    }).catch((error: unknown) => {
      console.error('Unable to load Cloudflare Turnstile:', error);
      if (active) setLoadError('Human verification could not load. Check your connection and try again.');
    });

    return () => {
      active = false;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [onToken]);

  useEffect(() => {
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }, [resetKey]);

  return (
    <div>
      <div ref={containerRef} />
      {loadError && <p role="alert" style={{ fontSize: 12, color: '#f87171', margin: 0 }}>{loadError}</p>}
    </div>
  );
}

interface NotionFormProps {
  variant?: 'hero' | 'article';
}

/** Where on the site the signup form was rendered. Sent with the `newsletter_signup` GA4 event. */
type SignupSource = 'sticky_bar' | 'hero_strip' | 'scroll_popup' | 'article_card';

/** Fires one GA4 `newsletter_signup` event. Safe when gtag is blocked (ad blockers). */
function trackNewsletterSignup(source: SignupSource): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const path = window.location.pathname;
  window.gtag('event', 'newsletter_signup', {
    signup_source: source,
    page_path: path,
    ...(path.startsWith('/blog/') ? { post_slug: path.replace(/^\/blog\//, '').replace(/\/+$/, '') } : {}),
  });
}

function trackSignupFormEvent(eventName: 'form_start' | 'form_submit', source: SignupSource): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const path = window.location.pathname;
  window.gtag('event', eventName, {
    signup_source: source,
    page_path: path,
    ...(path.startsWith('/blog/') ? { post_slug: path.replace(/^\/blog\//, '').replace(/\/+$/, '') } : {}),
  });
}

function useSubscribeForm(source: SignupSource) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [challengeEnabled, setChallengeEnabled] = useState(false);
  const started = useRef(false);
  const handleTurnstileToken = useCallback((token: string) => setTurnstileToken(token), []);

  function handleStart(): void {
    setChallengeEnabled(true);
    if (started.current) return;
    started.current = true;
    trackSignupFormEvent('form_start', source);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    if (!turnstileToken) {
      setChallengeEnabled(true);
      setState('error');
      setErrorMsg('Please complete the human verification.');
      return;
    }

    handleStart();
    trackSignupFormEvent('form_submit', source);
    setState('loading');
    setErrorMsg('');

    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), turnstileToken }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as any).error || 'Subscription failed');
      }

      setState('success');
      trackNewsletterSignup(source);
      setName('');
      setEmail('');
    } catch (err: any) {
      setState('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setTurnstileToken('');
      setTurnstileResetKey(key => key + 1);
    }
  }

  return {
    name, setName, email, setEmail, state, errorMsg, handleSubmit, handleStart,
    turnstileToken, turnstileResetKey, challengeEnabled, handleTurnstileToken,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared form fields + button
// ─────────────────────────────────────────────────────────────────────────────

function FormFields({
  name, setName, email, setEmail, state, errorMsg, handleSubmit, handleStart,
  turnstileToken, turnstileResetKey, challengeEnabled, handleTurnstileToken,
}: ReturnType<typeof useSubscribeForm>) {

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 13px',
    borderRadius: 8,
    border: '1.5px solid var(--a1-brd)',
    background: 'var(--bg)',
    color: 'var(--txt)',
    fontSize: 13.5,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.18s',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 11.5,
    fontWeight: 600,
    color: 'var(--mut)',
    marginBottom: 4,
    display: 'block',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  };

  if (state === 'success') {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '12px 16px',
        background: 'rgba(13,148,136,.10)',
        border: '1.5px solid var(--a1-brd)',
        borderRadius: 10,
      }}>
        <CheckCircle size={18} color="var(--a1)" strokeWidth={2.5} />
        <span style={{ fontSize: 13.5, color: 'var(--txt)', fontWeight: 600 }}>
          You're in! Check your inbox for updates.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocusCapture={handleStart} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {challengeEnabled && (
        <TurnstileWidget resetKey={turnstileResetKey} onToken={handleTurnstileToken} />
      )}

      {/* Name row */}
      <div>
        <label style={labelStyle}>Name <span style={{ color: 'var(--mut2)', fontWeight: 400, textTransform: 'none', fontSize: 11 }}>(optional)</span></label>
        <input
          type="text"
          placeholder="Navneet"
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={state === 'loading'}
          style={inputStyle}
          onFocus={e => (e.target.style.borderColor = 'var(--a1)')}
          onBlur={e => (e.target.style.borderColor = 'var(--a1-brd)')}
        />
      </div>

      {/* Email + button row */}
      <div>
        <label style={labelStyle}>Email <span style={{ color: '#f87171', fontSize: 11 }}>*</span></label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            disabled={state === 'loading'}
            style={{ ...inputStyle, flex: 1 }}
            onFocus={e => (e.target.style.borderColor = 'var(--a1)')}
            onBlur={e => (e.target.style.borderColor = 'var(--a1-brd)')}
          />
          <button
            type="submit"
            disabled={state === 'loading' || !email.trim() || !turnstileToken}
            style={{
              padding: '9px 18px',
              borderRadius: 8,
              border: 'none',
              background: 'var(--a1)',
              color: 'var(--a1-on)',
              fontSize: 13.5,
              fontWeight: 700,
              fontFamily: "'Inter', sans-serif",
              cursor: state === 'loading' ? 'not-allowed' : 'pointer',
              opacity: state === 'loading' || !email.trim() || !turnstileToken ? 0.7 : 1,
              transition: 'opacity 0.15s, transform 0.12s',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
            onMouseEnter={e => { if (state !== 'loading') (e.currentTarget.style.transform = 'scale(1.02)'); }}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {state === 'loading'
              ? <><Loader2 size={14} style={{ animation: 'spin 0.8s linear infinite' }} /> Subscribing…</>
              : 'Subscribe'}
          </button>
        </div>
      </div>

      {/* Error */}
      {state === 'error' && (
        <p style={{ fontSize: 12, color: '#f87171', margin: 0 }}>⚠ {errorMsg}</p>
      )}

      {/* Fine print */}
      <p style={{ fontSize: 11, color: 'var(--mut2)', margin: 0, lineHeight: 1.5 }}>
        No spam. Unsubscribe anytime. Free weekly digest.
      </p>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main export
// ─────────────────────────────────────────────────────────────────────────────

export function NotionForm({ variant = 'hero' }: NotionFormProps) {
  return variant === 'hero' ? <HeroStrip /> : <ArticleCard />;
}

// Keep old name working so you don't need to update every import
export { NotionForm as BeehiivForm };

// ─────────────────────────────────────────────────────────────────────────────
// Shows only on screens ≤ 640px. Dismissed for the session via React state.
// ─────────────────────────────────────────────────────────────────────────────

export function StickyNewsletterBar() {
  const [dismissed, setDismissed] = React.useState(false);
  const formState = useSubscribeForm('sticky_bar');

  if (dismissed) return null;

  return (
    <>
      {/* Mobile-only sticky bar */}
      <style>{`
        @media (min-width: 641px) { .sticky-nl-bar { display: none !important; } }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      `}</style>
      <div
        className="sticky-nl-bar"
        style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999,
          background: 'var(--surf)',
          borderTop: '1.5px solid var(--a1-brd)',
          padding: '14px 16px 20px',
          boxShadow: '0 -4px 24px rgba(0,0,0,.15)',
          animation: 'slideUp 0.3s ease',
        }}
      >
        {/* Dismiss button */}
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss newsletter signup"
          style={{
            position: 'absolute', top: 10, right: 12,
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--mut)', fontSize: 18, lineHeight: 1, padding: 4,
          }}
        >
          ✕
        </button>

        {/* Headline */}
        <div style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 800,
          fontSize: 13.5, color: 'var(--txt)', marginBottom: 3, paddingRight: 24,
        }}>
          Get the 3 best new AI tools every Friday
        </div>
        <div style={{ fontSize: 12, color: 'var(--mut)', marginBottom: 12 }}>
          Navneet Arya · Independent AI Tools Researcher · No spam
        </div>

        {/* Compact form — email only on mobile */}
        {formState.state === 'success' ? (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            color: 'var(--a1)', fontWeight: 600, fontSize: 13,
          }}>
            ✅ You're in! Check your inbox.
          </div>
        ) : (
          <form
            onSubmit={formState.handleSubmit}
            onFocusCapture={formState.handleStart}
            style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
          >
            {formState.challengeEnabled && (
              <TurnstileWidget
                resetKey={formState.turnstileResetKey}
                onToken={formState.handleTurnstileToken}
              />
            )}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={formState.email}
                onChange={e => formState.setEmail(e.target.value)}
                required
                disabled={formState.state === 'loading'}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1.5px solid var(--a1-brd)',
                  background: 'var(--bg)',
                  color: 'var(--txt)',
                  fontSize: 13,
                  outline: 'none',
                  boxSizing: 'border-box' as const,
                }}
              />
              <button
                type="submit"
                disabled={formState.state === 'loading' || !formState.email.trim() || !formState.turnstileToken}
                style={{
                  padding: '9px 16px',
                  borderRadius: 8, border: 'none',
                  background: 'var(--a1)', color: 'var(--a1-on)',
                  fontSize: 13, fontWeight: 700,
                  fontFamily: "'Inter', sans-serif",
                  cursor: 'pointer', flexShrink: 0,
                  opacity: formState.state === 'loading' || !formState.email.trim() || !formState.turnstileToken ? 0.7 : 1,
                }}
              >
                {formState.state === 'loading' ? '…' : 'Join'}
              </button>
            </div>
          </form>
        )}

        {formState.state === 'error' && (
          <p style={{ fontSize: 11, color: '#f87171', margin: '6px 0 0' }}>
            ⚠ {formState.errorMsg}
          </p>
        )}
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Hero strip (same layout as old BeehiivForm hero)
// ─────────────────────────────────────────────────────────────────────────────

function HeroStrip() {
  const formState = useSubscribeForm('hero_strip');

  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(13,148,136,.07) 0%, rgba(13,148,136,.03) 100%)',
      borderTop: '1px solid var(--a1-brd)',
      borderBottom: '1px solid var(--a1-brd)',
      padding: '26px 24px',
    }}>
      <div style={{
        maxWidth: 820, margin: '0 auto',
        display: 'flex', alignItems: 'flex-start', gap: 28, flexWrap: 'wrap',
      }}>
        {/* Left: icon + title + sub-copy */}
        <div style={{ flex: '0 0 auto', maxWidth: 270 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 5 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: 'var(--a1)',
              flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(13,148,136,.35)',
            }}>
              <Mail size={14} color="#fff" />
            </div>
            <span style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 800,
              fontSize: 14.5, color: 'var(--txt)', letterSpacing: '-0.02em',
            }}>
              3 best new AI tools — every Friday
            </span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--mut)', margin: '0 0 0 39px', lineHeight: 1.6 }}>
            Independently researched by Navneet Arya · Independent AI Tools Researcher · No spam. Unsubscribe anytime.
          </p>
        </div>

        {/* Right: form */}
        <div style={{ flex: '1 1 300px', minWidth: 260 }}>
          <FormFields {...formState} />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Article card (same layout as old BeehiivForm article)
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// Scroll-triggered popup (W2-T2)
// Shows at 65 % scroll depth on /tools/* and /blog/* pages only.
// Dismissed via close button → localStorage flag suppresses it for 7 days.
// ─────────────────────────────────────────────────────────────────────────────

const POPUP_KEY = 'ainexus-popup-shown';
const POPUP_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days in ms

function isPopupSuppressed(): boolean {
  try {
    const raw = localStorage.getItem(POPUP_KEY);
    if (!raw) return false;
    return Date.now() - parseInt(raw, 10) < POPUP_TTL;
  } catch {
    return false;
  }
}

function suppressPopup() {
  try { localStorage.setItem(POPUP_KEY, String(Date.now())); } catch { /* ignore */ }
}

function isEligiblePage(): boolean {
  const p = window.location.pathname;
  return p.startsWith('/tools/') || p.startsWith('/blog/');
}

export function ScrollNewsletterPopup() {
  const [visible, setVisible] = React.useState(false);
  const [exiting, setExiting] = React.useState(false);
  const formState = useSubscribeForm('scroll_popup');

  // Reset visibility whenever the user navigates to a new page
  React.useEffect(() => {
    setVisible(false);
    setExiting(false);
  }, [window.location.pathname]); // re-runs on each render after navigation

  React.useEffect(() => {
    if (isPopupSuppressed()) return;

    function handleScroll() {
      if (!isEligiblePage() || isPopupSuppressed()) return;
      // Phones already have the sticky bottom bar; showing both would overlap
      if (window.innerWidth <= 640) return;

      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      if (total > 0 && scrolled / total >= 0.65) {
        setVisible(true);
      }
    }

    // Also listen to popstate so the scroll handler re-checks the new page
    function handlePop() {
      setVisible(false);
      setExiting(false);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handlePop);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handlePop);
    };
  }, []);

  function dismiss() {
    suppressPopup();
    setExiting(true);
    setTimeout(() => setVisible(false), 300);
  }

  // Auto-dismiss after successful subscription
  React.useEffect(() => {
    if (formState.state === 'success') {
      suppressPopup();
      const t = setTimeout(() => dismiss(), 2500);
      return () => clearTimeout(t);
    }
  }, [formState.state]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes ainexus-slideUp {
          from { transform: translateY(24px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes ainexus-slideDown {
          from { transform: translateY(0);    opacity: 1; }
          to   { transform: translateY(24px); opacity: 0; }
        }
        .ainexus-popup {
          animation: ainexus-slideUp 0.28s cubic-bezier(0.22,1,0.36,1) forwards;
        }
        .ainexus-popup.exiting {
          animation: ainexus-slideDown 0.25s ease forwards;
        }
      `}</style>

      <div
        className={`ainexus-popup${exiting ? ' exiting' : ''}`}
        role="dialog"
        aria-modal="false"
        aria-label="Newsletter signup"
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 10000,
          width: 320,
          background: 'var(--surf)',
          border: '1.5px solid var(--a1-brd)',
          borderRadius: 16,
          padding: '20px 20px 18px',
          boxShadow: '0 8px 40px rgba(0,0,0,0.45)',
        }}
      >
        {/* Close button */}
        <button
          onClick={dismiss}
          aria-label="Close newsletter popup"
          style={{
            position: 'absolute',
            top: 12,
            right: 14,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--mut)',
            fontSize: 18,
            lineHeight: 1,
            padding: 4,
          }}
        >
          ✕
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, paddingRight: 24 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'var(--a1)',
            flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(13,148,136,.35)',
          }}>
            <Mail size={14} color="#fff" />
          </div>
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: 14,
            color: 'var(--txt)',
            letterSpacing: '-0.02em',
            lineHeight: 1.25,
          }}>
            New AI tool reviews weekly
          </span>
        </div>

        <p style={{ fontSize: 12, color: 'var(--mut)', margin: '0 0 14px 40px', lineHeight: 1.5 }}>
          No spam. Unsubscribe anytime.
        </p>

        {/* Form — email only, compact */}
        {formState.state === 'success' ? (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 14px',
            background: 'rgba(13,148,136,.10)',
            border: '1.5px solid var(--a1-brd)',
            borderRadius: 10,
          }}>
            <CheckCircle size={16} color="var(--a1)" strokeWidth={2.5} />
            <span style={{ fontSize: 13, color: 'var(--txt)', fontWeight: 600 }}>
              You're in! Talk soon.
            </span>
          </div>
        ) : (
          <form
            onSubmit={formState.handleSubmit}
            onFocusCapture={formState.handleStart}
            style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
          >
            {formState.challengeEnabled && (
              <TurnstileWidget
                resetKey={formState.turnstileResetKey}
                onToken={formState.handleTurnstileToken}
              />
            )}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                placeholder="your@email.com"
                value={formState.email}
                onChange={e => formState.setEmail(e.target.value)}
                required
                disabled={formState.state === 'loading'}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: 8,
                  border: '1.5px solid var(--a1-brd)',
                  background: 'var(--bg)',
                  color: 'var(--txt)',
                  fontSize: 13,
                  outline: 'none',
                  boxSizing: 'border-box' as const,
                }}
              />
              <button
                type="submit"
                disabled={formState.state === 'loading' || !formState.email.trim() || !formState.turnstileToken}
                style={{
                  padding: '9px 16px',
                  borderRadius: 8,
                  border: 'none',
                  background: 'var(--a1)',
                  color: 'var(--a1-on)',
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'Inter', sans-serif",
                  cursor: formState.state === 'loading' ? 'not-allowed' : 'pointer',
                  flexShrink: 0,
                  opacity: formState.state === 'loading' || !formState.email.trim() || !formState.turnstileToken ? 0.7 : 1,
                }}
              >
                {formState.state === 'loading' ? '…' : 'Join'}
              </button>
            </div>
          </form>
        )}

        {formState.state === 'error' && (
          <p style={{ fontSize: 11, color: '#f87171', margin: '6px 0 0' }}>
            ⚠ {formState.errorMsg}
          </p>
        )}
      </div>
    </>
  );
}

function ArticleCard() {
  const formState = useSubscribeForm('article_card');

  return (
    <div style={{
      background: 'var(--a1-card)',
      border: '1.5px solid var(--a1-brd)',
      borderRadius: 16, padding: '1.5rem', margin: '2.5rem 0',
      boxShadow: '0 4px 20px rgba(13,148,136,.09)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{
          width: 34, height: 34, borderRadius: 9, background: 'var(--a1)',
          flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 10px rgba(13,148,136,.30)',
        }}>
          <Mail size={16} color="#fff" />
        </div>
        <div>
          <div style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 800,
            fontSize: 15, color: 'var(--txt)', letterSpacing: '-0.02em', lineHeight: 1.2,
          }}>
            Get the 3 best new AI tools every Friday
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--mut)', marginTop: 2 }}>
            By Navneet Arya · Independent AI tools research
          </div>
        </div>
      </div>

      <FormFields {...formState} />
    </div>
  );
}
