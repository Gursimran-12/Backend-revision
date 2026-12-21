const express = require('express');
const router = express.Router();

const {getPatients, getPatientbyId, addNewPatient} = require("../controllers/patientController")

router.get("/", getPatients);

router.get("/:id", getPatientbyId);

router.post("/", addNewPatient);

module.exports = router;