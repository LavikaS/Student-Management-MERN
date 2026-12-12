import { useEffect, useState } from "react";

const EMPTY = { name: "", email: "", course: "" };
const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Name must be at least 2 characters";
  if (!EMAIL_RX.test(v.email.trim())) e.email = "Enter a valid email address";
  if (!v.course.trim()) e.course = "Course is required";
  return e;
}

export default function StudentForm({ editing, onSubmit, onCancel, saving, serverErrors }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues(editing ? { name: editing.name, email: editing.email, course: editing.course } : EMPTY);
    setErrors({});
  }, [editing]);

  useEffect(() => {
    if (serverErrors && Object.keys(serverErrors).length) setErrors(serverErrors);
  }, [serverErrors]);

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    const ok = await onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      course: values.course.trim(),
    });
    if (ok && !editing) setValues(EMPTY);
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{editing ? "Edit Student" : "Add Student"}</h2>

      {[
        ["name", "Full name", "text"],
        ["email", "Email", "email"],
        ["course", "Course", "text"],
      ].map(([key, label, type]) => (
        <label key={key}>
          <span>{label}</span>
          <input
            name={key}
            type={type}
            value={values[key]}
            onChange={handleChange}
            className={errors[key] ? "invalid" : ""}
            placeholder={label}
          />
          {errors[key] && <small className="error">{errors[key]}</small>}
        </label>
      ))}

      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? "Saving..." : editing ? "Update" : "Add"}
        </button>
        {editing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
