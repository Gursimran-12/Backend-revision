
const express = require("express");
const router = express.Router();

const patientController = require("../controllers/patient.controller");

router.post("/", patientController.createPatient);
router.get("/", patientController.getAllPatients);

module.exports = router;
