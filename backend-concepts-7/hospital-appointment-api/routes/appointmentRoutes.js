const express = require('express')
const router = express.Router()

const {getAllAppointment, getAppointmentbyId, createAppointment, cancelAppointment} = require("../controllers/appointmentController")

router.get("/", getAllAppointment);

// Get Appointment by Id
router.get("/:id", getAppointmentbyId);

// Create
router.post("/", createAppointment)

// cancel
router.patch("/:id", cancelAppointment);

module.exports = router;