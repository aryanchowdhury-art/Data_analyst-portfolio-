export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Aryan Chowdhury</span>
        <span className="footer-mono">Designed & built by Aryan Chowdhury</span>
      </div>
      <style>{`
        .footer {
          padding: 48px 0;
          position: relative;
          overflow: hidden;
        }
        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 120px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
        }
        .footer::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 160px;
          height: 50px;
          background-image: 
            linear-gradient(180deg, rgba(79,209,197,0.04) 60%, transparent 60%),
            linear-gradient(180deg, rgba(232,168,84,0.04) 85%, transparent 85%),
            linear-gradient(180deg, rgba(79,209,197,0.03) 40%, transparent 40%);
          background-size: 18px 100%, 28px 100%, 22px 100%;
          background-position: 0 100%, 24px 100%, 60px 100%;
          background-repeat: no-repeat;
          pointer-events: none;
        }
        .footer-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--text-muted);
          position: relative;
          z-index: 1;
        }
        .footer-mono {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          opacity: 0.7;
        }
        @media (max-width: 480px) {
          .footer-inner { 
            flex-direction: column; 
            gap: 10px; 
            text-align: center;
          }
        }
      `}</style>
    </footer>
  )
}