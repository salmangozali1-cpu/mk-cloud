const express = require("express");
const cors = require("cors");
const app = express();
const taskRoutes = require("./routes/taskRoutes");

app.use(cors());
app.use(express.json());
const PORT = 3000;

app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Task Management API");
});

app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
