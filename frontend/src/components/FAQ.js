import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    q: 'What prior knowledge does my child need to join this workshop?',
    a: 'No prior coding or robotics experience is needed! This workshop is designed for complete beginners. All you need is curiosity and a computer with a stable internet connection.',
  },
  {
    q: 'What equipment or software does my child need?',
    a: 'Just a computer (laptop or desktop) with a webcam and internet connection. All software used is free and web-based — no downloads or purchases required. We will send a detailed setup guide before the workshop starts.',
  },
  {
    q: 'How are the live sessions structured?',
    a: 'Each week consists of 3 live sessions of 90 minutes each, held on Monday, Wednesday, and Friday evenings. Sessions include concept explanation, live demos, hands-on coding exercises, and Q&A time.',
  },
  {
    q: 'What if my child misses a session?',
    a: 'All live sessions are recorded and made available within 24 hours. Your child can catch up at any time. Our mentors also hold weekly doubt-clearing sessions every Saturday.',
  },
  {
    q: 'Is there a refund policy?',
    a: 'Yes! We offer a full refund if you cancel within 7 days of enrollment, or if the workshop is cancelled by us. After 7 days, a 50% refund is available up to 3 days before the start date.',
  },
  {
    q: 'Will my child receive a certificate?',
    a: 'Yes! Every student who successfully completes the workshop and submits their final project receives a digital certificate from Kidrove, which can be shared on LinkedIn and school portfolios.',
  },
];

const FAQ = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq-inner">
          <div className="faq-header">
            <span className="section-label">❓ FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-sub">
              Have more questions? Reach us at{' '}
              <a href="mailto:hello@kidrove.com" style={{ color: 'var(--blue)' }}>hello@kidrove.com</a>
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`faq-item ${active === i ? 'faq-active' : ''}`}
                onClick={() => setActive(active === i ? null : i)}
              >
                <div className="faq-question">
                  <span>{faq.q}</span>
                  <span className="faq-icon">{active === i ? '−' : '+'}</span>
                </div>
                {active === i && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
