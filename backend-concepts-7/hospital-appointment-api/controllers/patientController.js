const patientServices = require("../services/patientServices")

// Get all Patients
const getPatients = (req,res) => {
    const patients = patientServices.getAllPatients();
    res.status(200).json({
        success: true,
        count: patients.length,
        patients: patients
    });
};

// Get Patient by Id
const getPatientbyId = (req,res) => {
    const patientId = Number(req.params.id);
    const patient = patientServices.getPatientbyId(patientId);

    if(!patient)
    {
        return res.status(404).json({
            success: false,
            message: "Paitent not found!"
        });
    }
    
    res.status(200).json({
        success: true,
        message: "Here is the requested patient",
        paitent: patient
    });
};

// Additon of a new Patient 

const addNewPatient = (req,res) => {
    const newPatient = patientServices.addNewPatient(req.body);

    res.status(201).json({
        success: true,
        message: "New Patient Created",
        newPatient: newPatient
    });
};

module.exports = {getPatients, getPatientbyId, addNewPatient};