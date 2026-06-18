import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      {/* Background blobs */}
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="hero-blob hero-blob-3" />

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-badges">
            <span className="badge badge-blue">🤖 AI & Robotics</span>
            <span className="badge badge-green">✅ Seats Filling Fast!</span>
          </div>

          <h1 className="hero-title">
            AI & Robotics<br />
            <span className="hero-title-highlight">Summer Workshop</span><br />
            for Kids! 🚀
          </h1>

          <p className="hero-desc">
            Give your child the superpower of the future! An exciting 4-week online
            workshop where kids aged 8–14 learn to build robots, code AI, and
            think like engineers — all while having fun!
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-icon">👧</span>
              <div>
                <p className="hero-stat-value">8–14 Years</p>
                <p className="hero-stat-label">Age Group</p>
              </div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-icon">📅</span>
              <div>
                <p className="hero-stat-value">4 Weeks</p>
                <p className="hero-stat-label">Duration</p>
              </div>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-icon">💻</span>
              <div>
                <p className="hero-stat-value">Online</p>
                <p className="hero-stat-label">Mode</p>
              </div>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#register">
              <button className="btn-primary hero-enroll-btn">
                🎯 Enroll Now — ₹2,999
              </button>
            </a>
            <a href="#details">
              <button className="btn-secondary">Learn More ↓</button>
            </a>
          </div>

          <p className="hero-startdate">
            🗓️ Starts <strong>15 July 2026</strong> · Limited Seats Available
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-card-main">
            <div className="hero-emoji-grid">
              <div className="emoji-box emoji-box-blue">🤖</div>
              <div className="emoji-box emoji-box-orange">💡</div>
              <div className="emoji-box emoji-box-green">🧠</div>
              <div className="emoji-box emoji-box-purple">🔬</div>
              <div className="emoji-box emoji-box-yellow">⚡</div>
              <div className="emoji-box emoji-box-pink">🎮</div>
            </div>
            <div className="hero-card-label">
              <span>🏆 Join 500+ Young Innovators</span>
            </div>
          </div>

          <div className="hero-floating-card hero-floating-1">
            <span>🎓</span>
            <div>
              <p className="float-title">Certificate</p>
              <p className="float-sub">On Completion</p>
            </div>
          </div>

          <div className="hero-floating-card hero-floating-2">
            <span>⭐</span>
            <div>
              <p className="float-title">4.9 / 5</p>
              <p className="float-sub">Student Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
