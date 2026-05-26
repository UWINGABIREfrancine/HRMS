import { useEffect, useState } from "react";
import API from "../api";

export default function Departments() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editId, setEditId] = useState(null);

  const load = () => API.get("/departments").then((r) => setList(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) { await API.put(`/departments/${editId}`, form); setEditId(null); }
    else await API.post("/departments", form);
    setForm({ name: "", description: "" });
    load();
  };

  const handleEdit = (item) => { setEditId(item.id); setForm({ name: item.name, description: item.description }); };
  const handleDelete = async (id) => { await API.delete(`/departments/${id}`); load(); };

  return (
    <div style={{ padding: 32 }}>
      <h2>Departments</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input style={styles.input} placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input style={styles.input} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button style={styles.btn} type="submit">{editId ? "Update" : "Add"}</button>
        {editId && <button style={styles.btnGray} type="button" onClick={() => { setEditId(null); setForm({ name: "", description: "" }); }}>Cancel</button>}
      </form>
      <table style={styles.table}>
        <thead><tr><th>#</th><th>Name</th><th>Description</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td><td>{d.name}</td><td>{d.description}</td>
              <td>
                <button style={styles.btnSm} onClick={() => handleEdit(d)}>Edit</button>
                <button style={{ ...styles.btnSm, background: "#e53935" }} onClick={() => handleDelete(d.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  form: { display: "flex", gap: 8, marginBottom: 24 },
  input: { padding: "8px 12px", border: "1px solid #ccc", borderRadius: 4, fontSize: 14 },
  btn: { padding: "8px 16px", background: "#1a73e8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" },
  btnGray: { padding: "8px 16px", background: "#888", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" },
  btnSm: { padding: "4px 10px", background: "#1a73e8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", marginRight: 4 },
  table: { width: "100%", borderCollapse: "collapse", background: "#fff" },
};
