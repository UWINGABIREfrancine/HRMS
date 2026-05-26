import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>SHRMS</span>
      <div style={styles.links}>
        <Link style={styles.link} to="/">Dashboard</Link>
        <Link style={styles.link} to="/departments">Departments</Link>
        <Link style={styles.link} to="/jobroles">Job Roles</Link>
        <Link style={styles.link} to="/employees">Employees</Link>
        <Link style={styles.link} to="/users">Users</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: { display: "flex", alignItems: "center", background: "#1a73e8", padding: "12px 24px", gap: 24 },
  brand: { color: "#fff", fontWeight: "bold", fontSize: 20, marginRight: "auto" },
  links: { display: "flex", gap: 16 },
  link: { color: "#fff", textDecoration: "none", fontSize: 15 },
};
