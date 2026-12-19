import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteBug, getBugs } from "../api/bugs.js";
import BugCard from "../components/BugCard.jsx";

export default function BugsPage() {
  const [filters, setFilters] = useState({ q: "", tag: "", severity: "" });
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBugs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setBugs(await getBugs(filters));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadBugs();
  }, [loadBugs]);

  async function handleDelete(id) {
    setError("");
    try {
      await deleteBug(id);
      await loadBugs();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function updateFilter(event) {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  return (
    <section>
      <div className="page-heading">
        <div><p className="eyebrow">Your debugging notes</p><h1>Bug entries</h1></div>
        <Link className="button button-primary" to="/bugs/new">Add bug</Link>
      </div>
      <div className="filters" aria-label="Filter bugs">
        <label className="search-field">
          Search
          <input name="q" value={filters.q} onChange={updateFilter} placeholder="Search title or notes" />
        </label>
        <label>
          Tag
          <input name="tag" value={filters.tag} onChange={updateFilter} placeholder="e.g. react" />
        </label>
        <label>
          Severity
          <select name="severity" value={filters.severity} onChange={updateFilter}>
            <option value="">All severities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>
      {error && <div className="notice notice-error" role="alert">{error}</div>}
      {loading ? <p className="notice">Loading bug entries...</p> : (
        bugs.length === 0
          ? <p className="notice">No bug entries found. Add one or adjust your filters.</p>
          : <div className="bug-grid">{bugs.map((bug) => (
            <BugCard key={bug._id} bug={bug} onDelete={handleDelete} />
          ))}</div>
      )}
    </section>
  );
}
