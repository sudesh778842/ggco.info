const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Cloudways!");
});

// Add this here
app.get("/new", (req, res) => {
  res.send("Redirect Successful!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
