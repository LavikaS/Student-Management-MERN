const BASE = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(body.message || "Request failed");
    err.errors = body.errors || {};
    throw err;
  }
  return body.data;
}

export const getStudents = (search = "") =>
  request(`/students${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const createStudent = (student) =>
  request("/students", { method: "POST", body: JSON.stringify(student) });

export const updateStudent = (id, student) =>
  request(`/students/${id}`, { method: "PUT", body: JSON.stringify(student) });

export const deleteStudent = (id) =>
  request(`/students/${id}`, { method: "DELETE" });
