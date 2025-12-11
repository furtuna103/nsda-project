const db = require("../db/dbConfig");

exports.getAllQuestions = (req, res) => {
  db.query("SELECT * FROM questions ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
};

exports.getSingleQuestion = (req, res) => {
  const { question_id } = req.params;

  db.query("SELECT * FROM questions WHERE id = ?", [question_id], (err, result) => {
    if (err || result.length === 0) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.json(result[0]);
  });
};

exports.postQuestion = (req, res) => {
  const { title, description, tag } = req.body;
  const user_id = req.user.id;

  const sql = `
    INSERT INTO questions (user_id, title, description, tag)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [user_id, title, description, tag], (err) => {
    if (err) return res.status(400).send(err);
    res.status(201).json({ message: "Question posted!" });
  });
};
