const express = require('express');
const router = express.Router();

const {getDoctors, getDoctorbyId, searchDoctor} = require("../controllers/doctorController")

router.get("/", getDoctors);

router.get("/search", searchDoctor);

router.get("/:id", getDoctorbyId);

module.exports = router;