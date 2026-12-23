
const express = require("express");
const patientRoutes = require("./routes/patients.routes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Patient API is running");
});

app.use("/api/patients", patientRoutes);

module.exports = app;
