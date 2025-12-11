const express = require("express");
const router = express.Router();
const {
  getAllQuestions,
  getSingleQuestion,
  postQuestion
} = require("../controllers/questionController");
const auth = require("../controllers/middleware/authMiddleware");

router.get("/", getAllQuestions);
router.get("/:question_id", getSingleQuestion);
router.post("/", auth, postQuestion);

module.exports = router;
