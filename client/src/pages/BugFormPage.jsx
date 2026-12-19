import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createBug, getBug, updateBug } from "../api/bugs.js";
import BugForm from "../components/BugForm.jsx";

export default function BugFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    let active = true;
    getBug(id)
      .then((result) => { if (active) setBug(result); })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  async function saveBug(values) {
    if (id) await updateBug(id, values);
    else await createBug(values);
    navigate("/");
  }

  if (loading) return <p className="notice">Loading bug entry...</p>;
  if (error) return <p className="notice notice-error" role="alert">{error}</p>;

  return (
    <section className="form-page">
      <p className="eyebrow">{id ? "Update your notes" : "Record what you learned"}</p>
      <h1>{id ? "Edit bug entry" : "Add a bug entry"}</h1>
      <BugForm initialBug={bug || undefined} submitLabel={id ? "Save changes" : "Create entry"} onSubmit={saveBug} />
    </section>
  );
}
