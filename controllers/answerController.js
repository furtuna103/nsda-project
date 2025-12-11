const db = require("../db/dbConfig");

exports.getAnswers = (req, res) => {
  const { question_id } = req.params;

  db.query(
    "SELECT * FROM answers WHERE question_id = ?",
    [question_id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    }
  );
};

exports.postAnswer = (req, res) => {
  const { question_id, answer } = req.body;
  const user_id = req.user.id;

  if (!answer) {
    return res.status(400).json({ message: "Answer is required" });
  }

  const sql = `
    INSERT INTO answers (question_id, user_id, answer)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [question_id, user_id, answer], (err) => {
    if (err) return res.status(400).send(err);
    res.status(201).json({ message: "Answer submitted!" });
  });
};
