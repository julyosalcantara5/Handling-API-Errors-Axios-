const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Sample data for testing
const users = [
  { id: 1, name: "Juan" },
  { id: 2, name: "Maria" },
];

app.get("/users", (req, res) => {
  res.json(users);
});

// Start the server
app.listen(4000, () => {
  console.log("Backend running at http://localhost:4000/users");
});