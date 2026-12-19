import { useEffect, useState } from "react";
import { getBugStats } from "../api/bugs.js";

export default function StatsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBugStats()
      .then(setStats)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="notice">Loading statistics...</p>;
  if (error) return <p className="notice notice-error" role="alert">{error}</p>;
  if (stats.total === 0) return <section><h1>Statistics</h1><p className="notice">No bug entries yet.</p></section>;

  return (
    <section>
      <p className="eyebrow">Learn from your history</p>
      <h1>Statistics</h1>
      <div className="stats-total"><span>Total bug entries</span><strong>{stats.total}</strong></div>
      <div className="stats-grid">
        <article className="stat-card">
          <h2>By severity</h2>
          {Object.entries(stats.bySeverity).map(([severity, count]) => (
            <div className="stat-row" key={severity}><span className={`severity severity-${severity}`}>{severity}</span><strong>{count}</strong></div>
          ))}
        </article>
        <article className="stat-card">
          <h2>By tag</h2>
          {Object.keys(stats.byTag).length === 0
            ? <p className="muted">No tags have been added.</p>
            : Object.entries(stats.byTag).map(([tag, count]) => (
              <div className="stat-row" key={tag}><span>{tag}</span><strong>{count}</strong></div>
            ))}
        </article>
      </div>
    </section>
  );
}
