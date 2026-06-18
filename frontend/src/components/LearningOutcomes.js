import React from 'react';
import './LearningOutcomes.css';

const outcomes = [
  {
    icon: '🤖',
    title: 'Build Real Robots',
    desc: 'Design and assemble working robotic prototypes using simple components and sensors.',
    color: 'blue',
  },
  {
    icon: '🧠',
    title: 'Understand AI Concepts',
    desc: 'Learn how artificial intelligence works — from machine learning basics to neural networks.',
    color: 'purple',
  },
  {
    icon: '💻',
    title: 'Learn to Code',
    desc: 'Write real Python code to control robots and train simple AI models from scratch.',
    color: 'green',
  },
  {
    icon: '🔬',
    title: 'Think Like an Engineer',
    desc: 'Develop problem-solving, logical thinking, and creative engineering skills.',
    color: 'orange',
  },
  {
    icon: '🎯',
    title: 'Complete a Real Project',
    desc: 'Build and present a capstone project on Demo Day — something to be proud of!',
    color: 'yellow',
  },
  {
    icon: '🏆',
    title: 'Earn a Certificate',
    desc: 'Receive a completion certificate recognized by leading STEM education communities.',
    color: 'pink',
  },
];

const LearningOutcomes = () => {
  return (
    <section className="outcomes" id="outcomes">
      <div className="outcomes-bg" />
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="section-label">🎯 Learning Outcomes</span>
          <h2 className="section-title">What Your Child Will Learn</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            After completing this workshop, your child will have real skills and a portfolio
            project to show the world!
          </p>
        </div>

        <div className="outcomes-grid">
          {outcomes.map((o, i) => (
            <div key={i} className={`outcome-card outcome-card-${o.color}`}>
              <div className={`outcome-icon outcome-icon-${o.color}`}>
                {o.icon}
              </div>
              <h3 className="outcome-title">{o.title}</h3>
              <p className="outcome-desc">{o.desc}</p>
            </div>
          ))}
        </div>

        <div className="outcomes-cta">
          <div className="outcomes-cta-inner">
            <div>
              <h3 className="outcomes-cta-title">Ready to unlock your child's potential? 🚀</h3>
              <p className="outcomes-cta-sub">Join 500+ young innovators already enrolled. Limited seats!</p>
            </div>
            <a href="#register">
              <button className="btn-primary">🎯 Register Now — ₹2,999</button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;
