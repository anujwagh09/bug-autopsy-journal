import { Link } from "react-router-dom";

export default function BugCard({ bug, onDelete }) {
  function confirmDelete() {
    if (window.confirm(`Delete "${bug.title}"? This cannot be undone.`)) {
      onDelete(bug._id);
    }
  }

  return (
    <article className="bug-card">
      <div className="card-heading">
        <h2>{bug.title}</h2>
        <span className={`severity severity-${bug.severity}`}>{bug.severity}</span>
      </div>
      {bug.tags?.length > 0 && (
        <ul className="tags" aria-label="Tags">
          {bug.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}
      <dl className="bug-notes">
        <div><dt>Symptom</dt><dd>{bug.symptom}</dd></div>
        <div><dt>Root cause</dt><dd>{bug.rootCause}</dd></div>
        <div><dt>Fix</dt><dd>{bug.fix}</dd></div>
      </dl>
      <div className="card-actions">
        <Link className="button button-secondary" to={`/bugs/${bug._id}/edit`}>Edit</Link>
        <button className="button button-danger" type="button" onClick={confirmDelete}>Delete</button>
      </div>
    </article>
  );
}
