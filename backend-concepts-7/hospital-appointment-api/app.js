const express = require('express');

const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes")

const app = express();

app.use(express.json());

// Doctor related Routes
app.use("/doctors", doctorRoutes);

// Patient related Routes
app.use("/patients", patientRoutes);

// Appointment related Routes
app.use("/appointment", appointmentRoutes);

// Home Page
app.get("/", (req,res) => {
    res.status(200).json({
        message: "Here is Hospital Appointment Booking API"
    });
});

module.exports = app;
