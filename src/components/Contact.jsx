export default function Contact() {
  return (
    <section id="contact">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">Contact</span>
          <h2>Let's talk data</h2>
          <p className="section-intro" style={{ marginBottom: 0 }}>
            Open to data analyst and data science roles. Reach out directly or check the work above.
          </p>
        </div>
        <div className="contact-links">
          <a className="contact-item" href="mailto:chowdhuryaryan81@gmail.com" target="_blank" rel="noopener noreferrer">
            <span className="contact-label">Email</span>
            <span>chowdhuryaryan81@gmail.com</span>
          </a>
          <a className="contact-item" href="https://github.com/aryanchowdhury-art" target="_blank" rel="noopener noreferrer">
            <span className="contact-label">GitHub</span>
            <span>github.com/aryanchowdhury-art</span>
          </a>
          <a className="contact-item" href="https://www.linkedin.com/in/aryan-chowdhury-b50069407/" target="_blank" rel="noopener noreferrer">
            <span className="contact-label">LinkedIn</span>
            <span>linkedin.com/in/aryan-chowdhury-b50069407/</span>
          </a>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 8vw, 80px);
          align-items: start;
        }
        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .contact-item {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 22px 26px;
          background: linear-gradient(145deg, rgba(23, 29, 38, 0.9), rgba(30, 37, 48, 0.9));
          border: 1px solid rgba(42, 50, 63, 0.8);
          border-radius: 14px;
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .contact-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(180deg, var(--teal), var(--amber));
          transform: scaleY(0);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          transform-origin: bottom;
        }
        .contact-item::after {
          position: absolute;
          top: 14px;
          right: 20px;
          font-size: 2.4rem;
          line-height: 1;
          opacity: 0.04;
          pointer-events: none;
          transition: all 0.3s ease;
        }
        .contact-item:nth-child(1)::after { content: '✉'; }
        .contact-item:nth-child(2)::after { content: '⚡'; }
        .contact-item:nth-child(3)::after { content: '🔗'; }
        .contact-item:hover {
          transform: translateX(6px);
          border-color: rgba(79, 209, 197, 0.25);
          background: rgba(30, 37, 48, 0.95);
          box-shadow: 0 16px 50px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(79, 209, 197, 0.06);
        }
        .contact-item:hover::before {
          transform: scaleY(1);
        }
        .contact-item:hover::after {
          opacity: 0.08;
          transform: scale(1.1) rotate(-5deg);
        }
        .contact-item:active {
          transform: translateX(3px);
        }
        .contact-label {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--teal);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 500;
        }
        .contact-item span:last-child {
          color: var(--text);
          font-size: 0.95rem;
          font-weight: 500;
          word-break: break-all;
        }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr; gap: 36px; }
        }
      `}</style>
    </section>
  )
}