import { useEffect, useState } from "react";
import API from "../api";

const empty = { first_name: "", last_name: "", email: "", phone: "", hire_date: "", department_id: "", jobrole_id: "", salary: "", status: "active" };

export default function Employees() {
  const [list, setList] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [jobroles, setJobroles] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => API.get("/employees").then((r) => setList(r.data));
  useEffect(() => {
    load();
    API.get("/departments").then((r) => setDepartments(r.data));
    API.get("/jobroles").then((r) => setJobroles(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) { await API.put(`/employees/${editId}`, form); setEditId(null); }
    else await API.post("/employees", form);
    setForm(empty);
    load();
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({ first_name: item.first_name, last_name: item.last_name, email: item.email, phone: item.phone, hire_date: item.hire_date?.split("T")[0] || "", department_id: item.department_id, jobrole_id: item.jobrole_id, salary: item.salary, status: item.status });
  };
  const handleDelete = async (id) => { await API.delete(`/employees/${id}`); load(); };
  const f = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  return (
    <div style={{ padding: 32 }}>
      <h2>Employees</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input style={styles.input} placeholder="First Name" {...f("first_name")} required />
        <input style={styles.input} placeholder="Last Name" {...f("last_name")} required />
        <input style={styles.input} placeholder="Email" type="email" {...f("email")} required />
        <input style={styles.input} placeholder="Phone" {...f("phone")} />
        <input style={styles.input} type="date" {...f("hire_date")} />
        <select style={styles.input} {...f("department_id")}>
          <option value="">Department</option>
          {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <select style={styles.input} {...f("jobrole_id")}>
          <option value="">Job Role</option>
          {jobroles.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
        </select>
        <input style={styles.input} placeholder="Salary" type="number" {...f("salary")} />
        <select style={styles.input} {...f("status")}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button style={styles.btn} type="submit">{editId ? "Update" : "Add"}</button>
        {editId && <button style={styles.btnGray} type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      <table style={styles.table}>
        <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Department</th><th>Job Role</th><th>Salary</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.first_name} {e.last_name}</td>
              <td>{e.email}</td><td>{e.phone}</td>
              <td>{e.department_name}</td><td>{e.jobrole_title}</td>
              <td>{e.salary}</td><td>{e.status}</td>
              <td>
                <button style={styles.btnSm} onClick={() => handleEdit(e)}>Edit</button>
                <button style={{ ...styles.btnSm, background: "#e53935" }} onClick={() => handleDelete(e.id)}>Delete</button>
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
