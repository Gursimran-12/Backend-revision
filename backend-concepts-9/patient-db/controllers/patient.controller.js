
const patientService = require("../services/patient.service");

// Create patient
const createPatient = async (req, res) => {
    try {
        const patient = await patientService.createPatient(req.body);

        res.status(201).json({
            message: "Patient created successfully",
            data: patient,
        });
    } catch (error) {
        console.error(error.message);
        res.status(400).json({
            message: "Failed to create patient",
        });
    }
};

// Get all patients
const getAllPatients = async (req, res) => {
    try {
        const patients = await patientService.getAllPatients();

        res.status(200).json({
            message: "Patients fetched successfully",
            data: patients,
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch patients",
        });
    }
};

module.exports = {
    createPatient,
    getAllPatients,
};
