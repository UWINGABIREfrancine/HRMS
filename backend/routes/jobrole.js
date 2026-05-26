const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT j.*, d.name as department_name FROM jobrole j LEFT JOIN department d ON j.department_id = d.id", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { title, description, department_id } = req.body;
  db.query("INSERT INTO jobrole (title, description, department_id) VALUES (?, ?, ?)", [title, description, department_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, title, description, department_id });
  });
});

router.put("/:id", (req, res) => {
  const { title, description, department_id } = req.body;
  db.query("UPDATE jobrole SET title=?, description=?, department_id=? WHERE id=?", [title, description, department_id, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Updated successfully" });
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM jobrole WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted successfully" });
  });
});

module.exports = router;
