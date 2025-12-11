const express = require("express");

const userRoutes = require("./routes/userRoutes");
const questionRoutes = require("./routes/questionRoutes");
const answerRoutes = require("./routes/answerRoutes");
const dbConnection = require("./db/dbConfig");

const app = express();

app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/question", questionRoutes);
app.use("/api/answer", answerRoutes);

app.get("/", (req, res) => {
  res.send("Evangadi Forum Backend Running");
});

app.listen(5500, () => {
  console.log("Server running on port 5500");
});
// Initialize database connection
