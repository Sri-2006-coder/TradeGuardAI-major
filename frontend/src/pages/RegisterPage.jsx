import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const nameError = touched.name && name.trim().length < 2 ? 'Please enter your full name.' : '';
  const emailError =
    touched.email && (!email.trim() || !email.includes('@'))
      ? 'Please enter a valid email address.'
      : '';
  const passwordError =
    touched.password && password.length < 6
      ? 'Password should be at least 6 characters.'
      : '';
  const confirmError =
    touched.confirmPassword && confirmPassword !== password
      ? 'Passwords do not match.'
      : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true, confirmPassword: true });
    setSubmitError('');

    if (
      name.trim().length < 2 ||
      !email.trim() ||
      !email.includes('@') ||
      password.length < 6 ||
      confirmPassword !== password
    ) {
      return;
    }

    setLoading(true);
    try {
      await register({ name, email, password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setSubmitError(err.message || 'Could not create account.');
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
              Create Your Investor Account
            </div>
            <h2>Make safer investment choices with clear AI insights.</h2>
            <p style={{ marginTop: 10 }}>
              Registration takes less than a minute. Once signed in, you can screen stocks, check
              suspicious offers, and save your assessments.
            </p>

            <div className="auth-perks">
              <div className="auth-perk">
                <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Check any stock, trading app, or high-yield offer in seconds</span>
              </div>
              <div className="auth-perk">
                <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Understand risk drivers without reading dense financial reports</span>
              </div>
              <div className="auth-perk">
                <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Keep a personal history of every opportunity you reviewed</span>
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            Frontend Preview Mode: accounts and saved checks are stored in your browser until
            connected to the Node.js + MongoDB backend.
          </div>
        </aside>

        <section className="auth-form-panel">
          <h1 style={{ fontSize: '1.55rem', marginBottom: 6 }}>Create account</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 22 }}>
            Start evaluating investment safety today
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
              <label className="form-label" htmlFor="reg-name">
                Full Name
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Lalitha U."
                className={`form-input ${nameError ? 'is-invalid' : ''}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'reg-name-error' : undefined}
                required
              />
              {nameError && (
                <span id="reg-name-error" className="form-error">
                  {nameError}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">
                Email Address
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`form-input ${emailError ? 'is-invalid' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'reg-email-error' : undefined}
                required
              />
              {emailError && (
                <span id="reg-email-error" className="form-error">
                  {emailError}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-password">
                Password
              </label>
              <div className="input-wrapper">
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  className={`form-input ${passwordError ? 'is-invalid' : ''}`}
                  style={{ paddingRight: 42 }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={passwordError ? 'reg-password-error' : undefined}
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
                <span id="reg-password-error" className="form-error">
                  {passwordError}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-confirm">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                className={`form-input ${confirmError ? 'is-invalid' : ''}`}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, confirmPassword: true }))}
                aria-invalid={Boolean(confirmError)}
                aria-describedby={confirmError ? 'reg-confirm-error' : undefined}
                required
              />
              {confirmError && (
                <span id="reg-confirm-error" className="form-error">
                  {confirmError}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 4 }}
              disabled={loading}
            >
              <UserPlus size={15} />
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
