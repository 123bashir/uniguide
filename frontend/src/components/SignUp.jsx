import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash, FaGraduationCap } from 'react-icons/fa';
import { signup } from '../api';
import Toast from './Toast';
import './Login.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', regNo: '', year: '', department: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = ({ target }) => {
    setForm((current) => ({ ...current, [target.name]: target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await signup(form);
      setToast({ type: 'success', message: data.message || 'Account created successfully. Please sign in.' });
      window.setTimeout(() => navigate('/login', { replace: true, state: { registered: true } }), 700);
    } catch (requestError) {
      const message = requestError.response?.data?.error || requestError.response?.data?.message || 'Unable to create your account. Please try again.';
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
      <section className="auth-side auth-side-register">
        <Link to="/" className="auth-brand"><span><FaGraduationCap /></span>EduGuide</Link>
        <div className="auth-side-copy">
          <span>Join EduGuide</span>
          <h1>Build a smarter<br />academic future.</h1>
          <p>Create your account and access study tools made for your university journey.</p>
        </div>
      </section>

      <section className="auth-main">
        <Link to="/" className="auth-back"><FaArrowLeft /> Back to home</Link>
        <div className="auth-card auth-card-register">
          <div className="auth-heading">
            <h2>Create your account</h2>
            <p>Start with a few details.</p>
          </div>

          {error && <div className="auth-error" role="alert">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-grid">
              <label>
                Full name
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" autoComplete="name" required />
              </label>
              <label>
                Email address
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label>
                Registration number
                <input name="regNo" value={form.regNo} onChange={handleChange} placeholder="e.g. U18CS1001" />
              </label>
              <label>
                Department
                <input name="department" value={form.department} onChange={handleChange} placeholder="e.g. Computer Science" />
              </label>
              <label>
                Year of study
                <select name="year" value={form.year} onChange={handleChange}>
                  <option value="">Select year</option>
                  <option value="1">Year 1</option>
                  <option value="2">Year 2</option>
                  <option value="3">Year 3</option>
                  <option value="4">Year 4</option>
                  <option value="5">Year 5</option>
                </select>
              </label>
              <label>
                Password
                <div className="auth-password">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                  <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </label>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
    </>
  );
};

export default SignUp;