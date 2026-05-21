const express = require("express");
const pool = require("./db");
const authMiddleware = require("./middleware");

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  const result = await pool.query("SELECT * FROM students");

  res.json({
    students: result.rows
  });
});

router.post("/", authMiddleware, async (req, res) => {
  const { name } = req.body;

  const result = await pool.query(
    "INSERT INTO students (name) VALUES ($1) RETURNING *",
    [name]
  );

  res.status(201).json({
    student: result.rows[0]
  });
});

router.delete("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;

  const result = await pool.query(
    "DELETE FROM students WHERE id = $1 RETURNING *",
    [id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({
      error: "Student not found"
    });
  }

  res.json({
    success: true,
    deleted: result.rows[0]
  });
});

module.exports = router;