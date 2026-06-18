import React from 'react';
import './WorkshopDetails.css';

const details = [
  { icon: '👧', label: 'Age Group', value: '8 – 14 Years', color: 'blue' },
  { icon: '📅', label: 'Duration', value: '4 Weeks', color: 'orange' },
  { icon: '💻', label: 'Mode', value: 'Online (Live)', color: 'green' },
  { icon: '💰', label: 'Fee', value: '₹2,999', color: 'purple' },
  { icon: '🗓️', label: 'Start Date', value: '15 July 2026', color: 'yellow' },
  { icon: '🎓', label: 'Certificate', value: 'On Completion', color: 'pink' },
];

const WorkshopDetails = () => {
  return (
    <section className="workshop-details" id="details">
      <div className="container">
        <div className="section-header">
          <span className="section-label">📋 Workshop Details</span>
          <h2 className="section-title">Everything You Need to Know</h2>
          <p className="section-sub">
            A fun, structured, and hands-on program designed specifically for young minds
            curious about technology and innovation.
          </p>
        </div>

        <div className="details-grid">
          {details.map((d, i) => (
            <div key={i} className={`detail-card detail-card-${d.color}`}>
              <div className={`detail-icon-wrap detail-icon-${d.color}`}>
                <span>{d.icon}</span>
              </div>
              <div>
                <p className="detail-label">{d.label}</p>
                <p className="detail-value">{d.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="workshop-about">
          <div className="workshop-about-text">
            <span className="section-label">🌟 About the Workshop</span>
            <h3 className="about-title">What makes this workshop special?</h3>
            <p>
              Our AI & Robotics Summer Workshop is designed to introduce children to the world
              of artificial intelligence and robotics in the most engaging way possible. Through
              a combination of live sessions, hands-on projects, and interactive challenges,
              kids will build their own AI models and robotic prototypes.
            </p>
            <p style={{ marginTop: 12 }}>
              Each session is led by experienced educators and industry professionals who
              know how to make complex concepts fun and easy to understand for young learners.
            </p>
            <div className="about-highlights">
              <div className="about-highlight">✅ Live interactive sessions</div>
              <div className="about-highlight">✅ Hands-on projects every week</div>
              <div className="about-highlight">✅ Small batch size (max 20 students)</div>
              <div className="about-highlight">✅ Doubt clearing sessions</div>
              <div className="about-highlight">✅ Certificate on completion</div>
              <div className="about-highlight">✅ Parent progress updates</div>
            </div>
          </div>
          <div className="workshop-about-visual">
            <div className="schedule-card">
              <h4 className="schedule-title">📆 Weekly Schedule</h4>
              <div className="schedule-list">
                <div className="schedule-item">
                  <span className="schedule-week">Week 1</span>
                  <span className="schedule-topic">Introduction to AI & Coding Basics</span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-week">Week 2</span>
                  <span className="schedule-topic">Robotics Fundamentals & Sensors</span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-week">Week 3</span>
                  <span className="schedule-topic">Build Your First AI Model</span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-week">Week 4</span>
                  <span className="schedule-topic">Final Project & Demo Day 🎉</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;
