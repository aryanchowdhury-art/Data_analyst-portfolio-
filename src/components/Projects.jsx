const biProjects = [
  {
    title: 'Retail Placement Analysis',
    desc: 'Excel/Power BI analysis using CRISP-DM to identify which age groups buy which retail products, combining review sentiment and location distance to recommend optimal store placements.',
    href: 'https://github.com/aryanchowdhury-art/sentimental-analysis-',
  },
  {
    title: 'Forecasting Accuracy Comparison',
    desc: 'Excel-based project using Kaggle forecasting datasets, applying CRISP-DM to compare forecasting approaches and evaluate which performed most accurately.',
    href: 'https://github.com/aryanchowdhury-art/Project_Forecasting_Tutorial_Datasets-from-kaggle',
  },
]

const sqlProjects = [
  {
    title: 'SQL Joins & Set Operations Practice',
    desc: 'Hands-on SQL project covering set operations and all major join types across two mini-schemas: an operations database and a programmer company database.',
    href: 'https://github.com/aryanchowdhury-art/SQL-Joins-Set-Operations-Practice',
  },
  {
    title: 'Supply Chain SQL Analysis',
    desc: 'Case study analyzing the DataCo Global supply chain dataset — inventory, supplier performance, order fulfillment, and logistics costs.',
    href: 'https://github.com/aryanchowdhury-art/chain-case-',
  },
  {
    title: 'E-Commerce SQL Analysis',
    desc: 'Advanced SQL over raw transactional data — joins, subqueries, window functions, and CTEs — to extract business insights from table relationships.',
    href: 'https://github.com/aryanchowdhury-art/E_commerce',
  },
]

const models = [
  { name: 'Linear Regression', repo: 'housing-price-prediction', note: 'Baseline — no regularization' },
  { name: 'Ridge Regression', repo: 'ridge-regression-housing', note: 'L2 penalty, handles multicollinearity' },
  { name: 'Lasso Regression', repo: 'lasso-regression-housing', note: 'L1 penalty, built-in feature selection' },
  { name: 'ElasticNet', repo: 'elasticnet-regression-housing', note: 'L1 + L2 combined' },
  { name: 'SGD Regression', repo: 'sgd-regression-housing', note: 'Gradient descent-based, scalable' },
  { name: 'Random Forest', repo: 'randomforest-regression-housing', note: 'Ensemble of decision trees' },
  { name: 'Gradient Boosting', repo: 'gradientboosting-regression-housing', note: 'Sequential boosted trees' },
  { name: 'SVR', repo: 'svr-regression-housing', note: 'Support vector regression' },
]

function ProjectCard({ title, desc, href }) {
  return (
    <a className="project-card" href={href} target="_blank" rel="noopener noreferrer">
      <h4>{title}</h4>
      <p>{desc}</p>
      <span className="project-link">View on GitHub →</span>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <span className="eyebrow">Projects</span>
        <h2>Work you can actually open</h2>
        <p className="section-intro">
          Real repositories, not mockups. Grouped by the kind of problem they solve.
        </p>

        <h3 className="group-title">BI & CRISP-DM</h3>
        <div className="project-grid">
          {biProjects.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>

        <h3 className="group-title">SQL Case Studies</h3>
        <div className="project-grid">
          {sqlProjects.map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>

        <h3 className="group-title">The Model Bench</h3>
        <p className="section-intro" style={{ marginBottom: 24 }}>
          Same housing dataset, nine regression approaches — run to actually compare
          trade-offs rather than assume one algorithm is "the" answer.
        </p>
        <div className="bench">
          {models.map((m) => (
            <a
              key={m.repo}
              className="bench-row"
              href={`https://github.com/aryanchowdhury-art/${m.repo}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="bench-name">{m.name}</span>
              <span className="bench-note">{m.note}</span>
              <span className="bench-link">↗</span>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .group-title {
          font-size: 1.15rem;
          margin: 64px 0 24px;
          color: var(--text);
          font-weight: 600;
          letter-spacing: -0.01em;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .group-title:first-of-type { margin-top: 0; }
        .group-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, var(--border), transparent);
          opacity: 0.6;
        }
        .project-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          perspective: 1000px;
        }
        .project-card {
          display: block;
          position: relative;
          background: linear-gradient(145deg, rgba(23, 29, 38, 0.95), rgba(30, 37, 48, 0.95));
          border: 1px solid rgba(42, 50, 63, 0.8);
          border-radius: 16px;
          padding: 30px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .project-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 30%, rgba(79, 209, 197, 0.03) 50%, transparent 70%);
          transform: translateX(-100%) skewX(-15deg);
          pointer-events: none;
        }
        .project-card:hover {
          border-color: rgba(79, 209, 197, 0.25);
          transform: translateY(-8px) scale(1.01);
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(79, 209, 197, 0.08), 0 0 50px rgba(79, 209, 197, 0.06);
        }
        .project-card:hover::before {
          opacity: 0.6;
        }
        .project-card:hover::after {
          animation: shimmer 0.9s ease-out;
        }
        .project-card:active {
          transform: translateY(-4px) scale(1.01);
        }
        .project-card h4 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          margin-bottom: 12px;
          font-weight: 600;
          transition: color 0.2s ease;
        }
        .project-card:hover h4 {
          color: var(--teal);
        }
        .project-card p {
          color: var(--text-muted);
          font-size: 0.92rem;
          margin-bottom: 24px;
          line-height: 1.65;
        }
        .project-link {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          color: var(--teal);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.25s ease;
          position: relative;
        }
        .project-card:hover .project-link {
          gap: 14px;
          text-shadow: 0 0 8px rgba(79, 209, 197, 0.3);
        }
        .bench {
          counter-reset: model-row;
          background: linear-gradient(180deg, rgba(15, 20, 25, 0.95), rgba(15, 20, 25, 0.98));
          border: 1px solid rgba(42, 50, 63, 0.8);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: inset 0 0 80px rgba(0, 0, 0, 0.4), 0 24px 60px rgba(0, 0, 0, 0.4);
          position: relative;
        }
        .bench::before {
          content: '○  regression_benchmark.py';
          display: block;
          padding: 16px 24px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-muted);
          background: linear-gradient(180deg, rgba(30, 37, 48, 0.5), rgba(23, 29, 38, 0.5));
          border-bottom: 1px solid rgba(42, 50, 63, 0.6);
          letter-spacing: 0.02em;
        }
        .bench-row {
          counter-increment: model-row;
          display: grid;
          grid-template-columns: 180px 1fr 24px;
          align-items: center;
          gap: 16px;
          padding: 16px 24px;
          background: transparent;
          border-bottom: 1px solid rgba(42, 50, 63, 0.4);
          font-family: var(--font-mono);
          font-size: 0.85rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }
        .bench-row:last-child { border-bottom: none; }
        .bench-row:hover {
          background: rgba(79, 209, 197, 0.03);
          padding-left: 28px;
        }
        .bench-name::before {
          content: counter(model-row, decimal-leading-zero) "  │  ";
          color: var(--teal);
          opacity: 0.3;
          font-weight: 400;
          transition: opacity 0.2s ease;
        }
        .bench-row:hover .bench-name::before {
          opacity: 0.7;
        }
        .bench-name { color: var(--amber); font-weight: 500; }
        .bench-note { color: var(--text-muted); font-family: var(--font-body); font-size: 0.85rem; }
        .bench-link { color: var(--teal); text-align: right; transition: all 0.25s ease; opacity: 0.5; }
        .bench-row:hover .bench-link {
          opacity: 1;
          transform: translate(3px, -3px);
        }
        @media (max-width: 640px) {
          .bench-row {
            grid-template-columns: 1fr;
            gap: 6px;
            padding: 16px 20px;
          }
          .bench-row:hover { padding-left: 20px; }
          .bench-link { display: none; }
        }
      `}</style>
    </section>
  )
}