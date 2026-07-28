export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <span className="eyebrow">Data Analyst</span>
        <h1>Aryan Chowdhury</h1>
        <p className="hero-sub">
          I turn raw, messy data into decisions — using SQL, Python, and Excel/Power BI,
          grounded in the CRISP-DM framework. Recent CS (AI/ML) graduate, currently deepening
          applied ML and data science through IIIT Bangalore.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">See my work</a>
          <a className="btn btn-ghost" href="#contact">Get in touch</a>
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          overflow: hidden;
          padding-top: clamp(100px, 12vw, 160px);
          padding-bottom: clamp(80px, 10vw, 140px);
          background-image: 
            radial-gradient(ellipse at 20% 50%, rgba(15,20,25,0.97) 0%, transparent 65%),
            radial-gradient(ellipse at 85% 80%, rgba(15,20,25,0.95) 0%, transparent 55%),
            linear-gradient(180deg, rgba(15,20,25,0.5) 0%, rgba(15,20,25,0.98) 100%),
            url(/image/og-image.png);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }
        .hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(2px 2px at 15% 25%, rgba(79,209,197,0.55) 50%, transparent 50%),
            radial-gradient(2.5px 2.5px at 35% 65%, rgba(232,168,84,0.45) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 55% 35%, rgba(79,209,197,0.4) 50%, transparent 50%),
            radial-gradient(2px 2px at 75% 75%, rgba(232,168,84,0.4) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 85% 45%, rgba(79,209,197,0.45) 50%, transparent 50%),
            radial-gradient(2px 2px at 25% 85%, rgba(232,168,84,0.3) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 65% 15%, rgba(79,209,197,0.35) 50%, transparent 50%),
            radial-gradient(2px 2px at 90% 90%, rgba(232,168,84,0.3) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 45% 55%, rgba(79,209,197,0.3) 50%, transparent 50%);
          background-size: 100% 100%;
          animation: pulseGlow 5s ease-in-out infinite alternate;
          pointer-events: none;
          z-index: 1;
        }
        .hero::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 180px;
          background: linear-gradient(180deg, transparent, var(--ink));
          pointer-events: none;
          z-index: 1;
        }
        .hero-inner { 
          position: relative; 
          z-index: 2; 
          max-width: 720px;
        }
        .hero h1 {
          font-size: clamp(2.4rem, 6vw, 3.6rem);
          margin-bottom: 24px;
          line-height: 1.05;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, var(--text) 0%, rgba(79, 209, 197, 0.85) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 2px 20px rgba(0,0,0,0.4));
        }
        .hero-sub {
          color: var(--text-muted);
          font-size: clamp(1.05rem, 2.2vw, 1.2rem);
          margin-bottom: 44px;
          line-height: 1.75;
          max-width: 640px;
          text-shadow: 0 2px 12px rgba(0,0,0,0.4);
        }
        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btn {
          font-family: var(--font-mono);
          font-size: 0.88rem;
          padding: 14px 28px;
          border-radius: 10px;
          border: 1px solid var(--border);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          font-weight: 500;
          letter-spacing: 0.02em;
          cursor: pointer;
        }
        .btn-primary {
          background: var(--teal);
          color: var(--ink);
          border-color: var(--teal);
          box-shadow: 0 0 0 rgba(79, 209, 197, 0);
        }
        .btn-primary:hover { 
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(79, 209, 197, 0.35), 0 0 60px rgba(79, 209, 197, 0.15);
        }
        .btn-primary:active {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(79, 209, 197, 0.2);
        }
        .btn-ghost {
          color: var(--text);
          background: transparent;
        }
        .btn-ghost::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(79, 209, 197, 0.08), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }
        .btn-ghost:hover { 
          border-color: var(--teal); 
          color: var(--teal); 
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
        }
        .btn-ghost:hover::before {
          transform: translateX(100%);
        }
        .btn-ghost:active {
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  )
}