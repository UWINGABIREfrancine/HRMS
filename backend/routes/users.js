const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT id, username, email, role, employee_id, created_at FROM users", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { username, password, email, role, employee_id } = req.body;
  db.query(
    "INSERT INTO users (username, password, email, role, employee_id) VALUES (?,?,?,?,?)",
    [username, password, email, role, employee_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, username, email, role });
    }
  );
});

router.put("/:id", (req, res) => {
  const { username, email, role, employee_id } = req.body;
  db.query(
    "UPDATE users SET username=?, email=?, role=?, employee_id=? WHERE id=?",
    [username, email, role, employee_id, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Updated successfully" });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted successfully" });
  });
});

module.exports = router;
