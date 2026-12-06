import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash, FaGraduationCap } from 'react-icons/fa';
import { login } from '../api';
import Toast from './Toast';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = ({ target }) => {
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setForm((current) => ({ ...current, [target.name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(form.email, form.password);
      localStorage.setItem('jwt', data.token);
      setToast({ type: 'success', message: data.message || 'Welcome back! You are signed in.' });
      window.setTimeout(() => navigate('/dashboard', { replace: true }), 500);
    } catch (requestError) {
      const message = requestError.response?.data?.error || requestError.response?.data?.message || 'Unable to sign in. Please try again.';
      setError(message);
      setToast({ type: 'error', message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <main className="auth-page">
      <section className="auth-side auth-side-login">
        <Link to="/" className="auth-brand"><span><FaGraduationCap /></span>EduGuide</Link>
        <div className="auth-side-copy">
          <span>Welcome back</span>
          <h1>Continue your<br />learning journey.</h1>
          <p>Access your resources, updates and academic tools in one place.</p>
        </div>
      </section>

      <section className="auth-main">
        <Link to="/" className="auth-back"><FaArrowLeft /> Back to home</Link>
        <div className="auth-card">
          <div className="auth-heading">
            <h2>Sign in to EduGuide</h2>
            <p>Enter your account details below.</p>
          </div>

          {error && <div className="auth-error" role="alert">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Email address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Password
              <div className="auth-password">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </label>

            <div className="auth-options">
              <label className="auth-check">
                <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} />
                Remember me
              </label>
              <a href="mailto:hello@eduguide.ng?subject=Password reset">Forgot password?</a>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="auth-switch">New to EduGuide? <Link to="/register">Create an account</Link></p>
        </div>
      </section>
    </main>
    </>
  );
};

export default Login;