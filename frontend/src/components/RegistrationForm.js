import React, { useState } from 'react';
import './RegistrationForm.css';

const RegistrationForm = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    else if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';

    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email';

    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) errs.phone = 'Enter a valid 10-digit Indian mobile number';

    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    setApiError('');

    try {
      const res = await fetch('https://workshop-zetj.onrender.com/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setForm({ name: '', email: '', phone: '' });
      } else {
        setApiError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setApiError('Unable to connect to server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section className="register" id="register">
        <div className="container">
          <div className="success-card">
            <div className="success-icon">🎉</div>
            <h2 className="success-title">You're Registered!</h2>
            <p className="success-sub">
              Thank you! We've received your registration for the<br />
              <strong>AI & Robotics Summer Workshop</strong>.<br />
              Our team will reach out to you within 24 hours.
            </p>
            <div className="success-details">
              <span>📅 Starts: 15 July 2026</span>
              <span>💰 Fee: ₹2,999</span>
              <span>💻 Mode: Online</span>
            </div>
            <button className="btn-primary" onClick={() => setSuccess(false)}>
              Register Another
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="register" id="register">
      <div className="container">
        <div className="register-inner">
          <div className="register-info">
            <span className="section-label">📝 Register Now</span>
            <h2 className="section-title">Secure Your Child's Spot Today!</h2>
            <p className="section-sub">
              Fill in the form and our team will contact you within 24 hours with
              payment details and next steps.
            </p>

            <div className="register-perks">
              <div className="register-perk">
                <span>🎯</span>
                <div>
                  <p className="perk-title">Limited Seats</p>
                  <p className="perk-sub">Max 20 students per batch for personal attention</p>
                </div>
              </div>
              <div className="register-perk">
                <span>💰</span>
                <div>
                  <p className="perk-title">Fee: ₹2,999 only</p>
                  <p className="perk-sub">All materials & certificate included</p>
                </div>
              </div>
              <div className="register-perk">
                <span>📅</span>
                <div>
                  <p className="perk-title">Starts 15 July 2026</p>
                  <p className="perk-sub">Register before seats fill up!</p>
                </div>
              </div>
              <div className="register-perk">
                <span>🔄</span>
                <div>
                  <p className="perk-title">7-Day Refund Policy</p>
                  <p className="perk-sub">Full refund if you change your mind</p>
                </div>
              </div>
            </div>
          </div>

          <div className="register-form-wrap">
            <div className="form-card">
              <h3 className="form-card-title">Register Your Child 🚀</h3>
              <p className="form-card-sub">Free registration · No payment now</p>

              {apiError && (
                <div className="api-error">⚠️ {apiError}</div>
              )}

              <form onSubmit={handleSubmit} className="register-form" noValidate>
                <div className={`form-group ${errors.name ? 'form-group-error' : ''}`}>
                  <label htmlFor="name">Parent / Guardian Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="error-msg">⚠ {errors.name}</span>}
                </div>

                <div className={`form-group ${errors.email ? 'form-group-error' : ''}`}>
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
                </div>

                <div className={`form-group ${errors.phone ? 'form-group-error' : ''}`}>
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter 10-digit mobile number"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={10}
                  />
                  {errors.phone && <span className="error-msg">⚠ {errors.phone}</span>}
                </div>

                <button
                  type="submit"
                  className="btn-primary submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner" />
                      Submitting...
                    </>
                  ) : (
                    '🎯 Submit Registration'
                  )}
                </button>

                <p className="form-note">
                  🔒 Your data is safe with us. We never share your information.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
