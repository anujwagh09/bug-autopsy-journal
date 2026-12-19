import { useState } from "react";

const blankBug = {
  title: "",
  symptom: "",
  rootCause: "",
  fix: "",
  severity: "medium",
  tags: [],
};

export default function BugForm({ initialBug = blankBug, submitLabel, onSubmit }) {
  const [values, setValues] = useState({
    ...blankBug,
    ...initialBug,
    tags: initialBug.tags || [],
  });
  const [tagText, setTagText] = useState((initialBug.tags || []).join(", "));
  const [errorMessage, setErrorMessage] = useState("");
  const [validationErrors, setValidationErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  function updateField(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setErrorMessage("");
    setValidationErrors([]);

    const bug = {
      ...values,
      tags: tagText.split(",").map((tag) => tag.trim().toLowerCase()).filter(Boolean),
    };

    try {
      await onSubmit(bug);
    } catch (error) {
      setErrorMessage(error.message);
      setValidationErrors(error.errors || []);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {errorMessage && <div className="notice notice-error" role="alert">{errorMessage}</div>}
      {validationErrors.length > 0 && (
        <ul className="validation-errors" role="alert">
          {validationErrors.map((error, index) => <li key={`${error}-${index}`}>{error}</li>)}
        </ul>
      )}
      <label>
        Title
        <input name="title" value={values.title} onChange={updateField} minLength="3" maxLength="100" required />
      </label>
      <label>
        Symptom
        <textarea name="symptom" value={values.symptom} onChange={updateField} required rows="3" />
      </label>
      <label>
        Root cause
        <textarea name="rootCause" value={values.rootCause} onChange={updateField} required rows="3" />
      </label>
      <label>
        Fix
        <textarea name="fix" value={values.fix} onChange={updateField} required rows="3" />
      </label>
      <div className="form-row">
        <label>
          Severity
          <select name="severity" value={values.severity} onChange={updateField}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>
          Tags <span className="hint">(comma-separated, up to 5)</span>
          <input value={tagText} onChange={(event) => setTagText(event.target.value)} placeholder="react, api, mongodb" />
        </label>
      </div>
      <button className="button button-primary" type="submit" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
