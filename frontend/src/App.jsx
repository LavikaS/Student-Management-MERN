import { useCallback, useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import * as api from "./api.js";

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [serverErrors, setServerErrors] = useState({});

  const load = useCallback(async (term) => {
    setLoading(true);
    try {
      setStudents(await api.getStudents(term));
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced server-side search
  useEffect(() => {
    const t = setTimeout(() => load(search), 300);
    return () => clearTimeout(t);
  }, [search, load]);

  const handleSubmit = async (data) => {
    setSaving(true);
    setServerErrors({});
    try {
      if (editing) {
        await api.updateStudent(editing._id, data);
        setEditing(null);
      } else {
        await api.createStudent(data);
      }
      setError("");
      await load(search);
      return true;
    } catch (e) {
      setServerErrors(e.errors || {});
      setError(e.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    try {
      await api.deleteStudent(student._id);
      if (editing?._id === student._id) setEditing(null);
      await load(search);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>
      {error && <div className="alert">{error}</div>}

      <div className="layout">
        <StudentForm
          editing={editing}
          onSubmit={handleSubmit}
          onCancel={() => { setEditing(null); setServerErrors({}); }}
          saving={saving}
          serverErrors={serverErrors}
        />

        <section className="card">
          <div className="list-head">
            <h2>Students ({students.length})</h2>
            <input
              className="search"
              type="search"
              placeholder="Search name, email or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <StudentList
            students={students}
            loading={loading}
            onEdit={(s) => { setEditing(s); setServerErrors({}); }}
            onDelete={handleDelete}
          />
        </section>
      </div>
    </div>
  );
}
