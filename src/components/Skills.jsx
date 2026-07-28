const groups = [
  {
    label: 'SQL',
    items: ['Joins & set operations', 'Window functions', 'CTEs & subqueries', 'Schema design'],
  },
  {
    label: 'Python / ML',
    items: ['pandas, numpy, scikit-learn', 'Regression modeling', 'Model evaluation & comparison', 'Data cleaning & EDA'],
  },
  {
    label: 'Excel / BI',
    items: ['Power BI dashboards', 'CRISP-DM methodology', 'Pivot tables & forecasting', 'Stakeholder-ready reporting'],
  },
  {
    label: 'Tools',
    items: ['Git & GitHub', 'Jupyter', 'VS Code', 'Kaggle datasets'],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <span className="eyebrow">Skills</span>
        <h2>What I bring to a data team</h2>
        <p className="section-intro">
          Grouped by where I use them, not by how impressive they sound.
        </p>
        <div className="skills-grid">
          {groups.map((g) => (
            <div className="skill-card" key={g.label}>
              <h3>{g.label}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
        }
        .skill-card {
          background: linear-gradient(145deg, rgba(23, 29, 38, 0.9), rgba(30, 37, 48, 0.9));
          border: 1px solid rgba(42, 50, 63, 0.8);
          border-radius: 16px;
          padding: 30px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .skill-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--teal);
          opacity: 0.6;
          transition: all 0.3s ease;
        }
        .skill-card:nth-child(4n+2)::before { background: var(--amber); }
        .skill-card:nth-child(4n+3)::before { background: rgba(79, 209, 197, 0.5); }
        .skill-card:nth-child(4n+4)::before { background: rgba(232, 168, 84, 0.5); }
        .skill-card:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: rgba(79, 209, 197, 0.2);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(79, 209, 197, 0.05);
        }
        .skill-card:hover::before {
          opacity: 1;
          height: 3px;
          box-shadow: 0 0 20px currentColor;
        }
        .skill-card h3 {
          font-size: 1.1rem;
          color: var(--amber);
          margin-bottom: 20px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }
        .skill-card ul { list-style: none; }
        .skill-card li {
          font-size: 0.94rem;
          color: var(--text-muted);
          padding: 10px 0;
          border-top: 1px solid rgba(42, 50, 63, 0.5);
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .skill-card li::before {
          content: '›';
          color: var(--teal);
          font-size: 1.2rem;
          line-height: 1;
          opacity: 0.4;
          transition: all 0.2s ease;
          font-weight: 700;
        }
        .skill-card:hover li { color: var(--text); }
        .skill-card:hover li::before {
          opacity: 1;
          transform: translateX(4px);
        }
        .skill-card li:first-child { border-top: none; padding-top: 0; }
        .skill-card li:last-child { padding-bottom: 0; }
        @media (max-width: 640px) {
          .skill-card { padding: 24px; }
        }
      `}</style>
    </section>
  )
}