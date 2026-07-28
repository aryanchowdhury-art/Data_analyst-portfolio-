export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        <div>
          <span className="eyebrow">About</span>
          <h2>How I work</h2>
        </div>
        <div className="about-body">
          <p>
            I graduated with a B.Tech in Computer Science (AI/ML) in 2025 and I'm currently
            completing an Advanced Certificate in Generative AI-powered Data Science through
            IIIT Bangalore. Since graduating, I've built a portfolio of projects rather than
            waiting for a job to teach me — spanning SQL case studies, Excel/Power BI analysis
            using the CRISP-DM framework, and applied machine learning.
          </p>
          <p>
            My approach is methodical: I don't stop at "a model that works." On the housing
            price project below, I ran the same dataset through nine different regression
            approaches to actually understand the trade-offs between them, rather than picking
            one and assuming it was the right choice.
          </p>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: clamp(40px, 8vw, 80px);
          align-items: start;
          position: relative;
        }
        .about-body {
          position: relative;
        }
        .about-body p {
          color: var(--text-muted);
          margin-bottom: 24px;
          line-height: 1.8;
          font-size: 1.08rem;
          transition: color 0.3s ease;
        }
        .about-body p:hover {
          color: var(--text);
        }
        .about-body p:last-child { margin-bottom: 0; }
        @media (min-width: 769px) {
          .about-body {
            padding-left: 48px;
          }
          .about-body::before {
            content: '';
            position: absolute;
            left: 0;
            top: 6px;
            bottom: 6px;
            width: 1px;
            background: linear-gradient(180deg, var(--teal), var(--amber), transparent);
            opacity: 0.4;
          }
        }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr; gap: 20px; }
          .about-body p { font-size: 1rem; }
        }
      `}</style>
    </section>
  )
}