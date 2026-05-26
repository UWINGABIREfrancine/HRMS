import { useEffect, useState } from "react";
import API from "../api";

const empty = { username: "", password: "", email: "", role: "user", employee_id: "" };

export default function Users() {
  const [list, setList] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => API.get("/users").then((r) => setList(r.data));
  useEffect(() => {
    load();
    API.get("/employees").then((r) => setEmployees(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) { await API.put(`/users/${editId}`, form); setEditId(null); }
    else await API.post("/users", form);
    setForm(empty);
    load();
  };

  const handleEdit = (item) => { setEditId(item.id); setForm({ username: item.username, password: "", email: item.email, role: item.role, employee_id: item.employee_id }); };
  const handleDelete = async (id) => { await API.delete(`/users/${id}`); load(); };
  const f = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  return (
    <div style={{ padding: 32 }}>
      <h2>Users</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input style={styles.input} placeholder="Username" {...f("username")} required />
        <input style={styles.input} placeholder="Password" type="password" {...f("password")} required={!editId} />
        <input style={styles.input} placeholder="Email" type="email" {...f("email")} required />
        <select style={styles.input} {...f("role")}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <select style={styles.input} {...f("employee_id")}>
          <option value="">Link Employee</option>
          {employees.map((e) => <option key={e.id} value={e.id}>{e.first_name} {e.last_name}</option>)}
        </select>
        <button style={styles.btn} type="submit">{editId ? "Update" : "Add"}</button>
        {editId && <button style={styles.btnGray} type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      <table style={styles.table}>
        <thead><tr><th>#</th><th>Username</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td><td>{u.username}</td><td>{u.email}</td><td>{u.role}</td>
              <td>
                <button style={styles.btnSm} onClick={() => handleEdit(u)}>Edit</button>
                <button style={{ ...styles.btnSm, background: "#e53935" }} onClick={() => handleDelete(u.id)}>Delete</button>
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
