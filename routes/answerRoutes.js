const express = require("express");
const router = express.Router();
const {
  getAnswers,
  postAnswer
} = require("../controllers/answerController");
const auth = require("../controllers/middleware/authMiddleware");

router.get("/:question_id", getAnswers);
router.post("/", auth, postAnswer);

module.exports = router;
