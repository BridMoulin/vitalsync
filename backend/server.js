const express = require("express");
const app = express();

app.get("/health", (req, res) => {
    res.json({ status: "healthy", service: "vitalsync" });
});

app.get("/api/activities", (req, res) => {
res.json([]);
});

app.get("/api/users", (req, res) => {
  res.json([{ id: 1, name: "Thomas" }]);
});

app.listen(3000, () => console.log("VitalSync backend listening on port 3000"));