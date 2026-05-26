import { useEffect, useState } from "react";
import API from "../api";

export default function JobRoles() {
  const [list, setList] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", department_id: "" });
  const [editId, setEditId] = useState(null);

  const load = () => API.get("/jobroles").then((r) => setList(r.data));
  useEffect(() => {
    load();
    API.get("/departments").then((r) => setDepartments(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) { await API.put(`/jobroles/${editId}`, form); setEditId(null); }
    else await API.post("/jobroles", form);
    setForm({ title: "", description: "", department_id: "" });
    load();
  };

  const handleEdit = (item) => { setEditId(item.id); setForm({ title: item.title, description: item.description, department_id: item.department_id }); };
  const handleDelete = async (id) => { await API.delete(`/jobroles/${id}`); load(); };

  return (
    <div style={{ padding: 32 }}>
      <h2>Job Roles</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input style={styles.input} placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input style={styles.input} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <select style={styles.input} value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })}>
          <option value="">Select Department</option>
          {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <button style={styles.btn} type="submit">{editId ? "Update" : "Add"}</button>
        {editId && <button style={styles.btnGray} type="button" onClick={() => { setEditId(null); setForm({ title: "", description: "", department_id: "" }); }}>Cancel</button>}
      </form>
      <table style={styles.table}>
        <thead><tr><th>#</th><th>Title</th><th>Description</th><th>Department</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map((j) => (
            <tr key={j.id}>
              <td>{j.id}</td><td>{j.title}</td><td>{j.description}</td><td>{j.department_name}</td>
              <td>
                <button style={styles.btnSm} onClick={() => handleEdit(j)}>Edit</button>
                <button style={{ ...styles.btnSm, background: "#e53935" }} onClick={() => handleDelete(j.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  form: { display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" },
  input: { padding: "8px 12px", border: "1px solid #ccc", borderRadius: 4, fontSize: 14 },
  btn: { padding: "8px 16px", background: "#1a73e8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" },
  btnGray: { padding: "8px 16px", background: "#888", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" },
  btnSm: { padding: "4px 10px", background: "#1a73e8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", marginRight: 4 },
  table: { width: "100%", borderCollapse: "collapse", background: "#fff" },
};
