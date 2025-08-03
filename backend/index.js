const express = require("express");
const cors = require("cors");
const data = require("./data.json");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get("/api/user", (req, res) => {
  res.json(data.user);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
