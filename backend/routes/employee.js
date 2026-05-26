const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  const sql = `
    SELECT e.*, d.name as department_name, j.title as jobrole_title
    FROM employee e
    LEFT JOIN department d ON e.department_id = d.id
    LEFT JOIN jobrole j ON e.jobrole_id = j.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { first_name, last_name, email, phone, hire_date, department_id, jobrole_id, salary, status } = req.body;
  db.query(
    "INSERT INTO employee (first_name, last_name, email, phone, hire_date, department_id, jobrole_id, salary, status) VALUES (?,?,?,?,?,?,?,?,?)",
    [first_name, last_name, email, phone, hire_date, department_id, jobrole_id, salary, status],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, ...req.body });
    }
  );
});

router.put("/:id", (req, res) => {
  const { first_name, last_name, email, phone, hire_date, department_id, jobrole_id, salary, status } = req.body;
  db.query(
    "UPDATE employee SET first_name=?, last_name=?, email=?, phone=?, hire_date=?, department_id=?, jobrole_id=?, salary=?, status=? WHERE id=?",
    [first_name, last_name, email, phone, hire_date, department_id, jobrole_id, salary, status, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Updated successfully" });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM employee WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted successfully" });
  });
});

module.exports = router;
