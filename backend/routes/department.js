const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM department", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.post("/", (req, res) => {
  const { name, description } = req.body;
  db.query("INSERT INTO department (name, description) VALUES (?, ?)", [name, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, name, description });
  });
});

router.put("/:id", (req, res) => {
  const { name, description } = req.body;
  db.query("UPDATE department SET name=?, description=? WHERE id=?", [name, description, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Updated successfully" });
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM department WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted successfully" });
  });
});

module.exports = router;
