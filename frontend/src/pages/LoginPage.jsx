import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, ShieldCheck, Sparkles, Newspaper, Lightbulb } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login, loginDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const emailError =
    touched.email && (!email.trim() || !email.includes('@'))
      ? 'Please enter a valid email address.'
      : '';
  const passwordError =
    touched.password && password.length < 6
      ? 'Password must be at least 6 characters.'
      : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    setSubmitError('');

    if (!email.trim() || !email.includes('@') || password.length < 6) {
      return;
    }

    setLoading(true);
    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(err.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setSubmitError('');
    setLoading(true);
    try {
      await loginDemo();
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(err.message || 'Demo login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <aside className="auth-aside">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: '#93c5fd', fontWeight: 600, marginBottom: 14 }}>
              <ShieldCheck size={16} />
              TradeGuard AI Investor Portal
            </div>
            <h2>Evaluate risk and spot scams before you invest.</h2>
            <p style={{ marginTop: 10 }}>
              Sign in to access your interactive safety dashboard, custom opportunity checker, and
              saved assessment history.
            </p>

            <div className="auth-perks">
              <div className="auth-perk">
                <span className="auth-perk-icon">
                  <Sparkles size={15} />
                </span>
                <span>0–100 Investment Safety Score with clear Low, Medium, and High Risk labels</span>
              </div>
              <div className="auth-perk">
                <span className="auth-perk-icon">
                  <Newspaper size={15} />
                </span>
                <span>Financial news & public mood summary for every company or platform</span>
              </div>
              <div className="auth-perk">
                <span className="auth-perk-icon">
                  <Lightbulb size={15} />
                </span>
                <span>Plain-English factor breakdown showing why an investment was flagged</span>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: 14,
              borderRadius: 12,
              background: 'rgba(255, 255, 255, 0.09)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              fontSize: '0.82rem',
            }}
          >
            <div style={{ fontWeight: 700, color: '#ffffff', marginBottom: 4 }}>Demo Credentials</div>
            <div>Email: <code style={{ color: '#bfdbfe' }}>investor@tradeguard.ai</code></div>
            <div>Password: <code style={{ color: '#bfdbfe' }}>Demo@1234</code></div>
          </div>
        </aside>

        <section className="auth-form-panel">
          <h1 style={{ fontSize: '1.55rem', marginBottom: 6 }}>Welcome back</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 22 }}>
            Sign in to your TradeGuard AI account
          </p>

          {submitError && (
            <div
              role="alert"
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                background: 'var(--high-bg)',
                border: '1px solid var(--high-border)',
                color: 'var(--high)',
                fontSize: '0.86rem',
                fontWeight: 500,
                marginBottom: 16,
              }}
            >
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                Email Address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`form-input ${emailError ? 'is-invalid' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'login-email-error' : undefined}
                required
              />
              {emailError && (
                <span id="login-email-error" className="form-error">
                  {emailError}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">
                Password
              </label>
              <div className="input-wrapper">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className={`form-input ${passwordError ? 'is-invalid' : ''}`}
                  style={{ paddingRight: 42 }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={passwordError ? 'login-password-error' : undefined}
                  required
                />
                <button
                  type="button"
                  className="input-action"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {passwordError && (
                <span id="login-password-error" className="form-error">
                  {passwordError}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 4 }}
              disabled={loading}
            >
              <Lock size={15} />
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              margin: '16px 0',
              color: 'var(--text-muted)',
              fontSize: '0.8rem',
            }}
          >
            <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span>or</span>
            <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%' }}
            onClick={handleDemoLogin}
            disabled={loading}
          >
            Sign In with Demo Investor Account
          </button>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            New to TradeGuard AI?{' '}
            <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              Create an account
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
