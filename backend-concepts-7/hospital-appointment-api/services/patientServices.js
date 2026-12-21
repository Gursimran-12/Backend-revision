const patients = require("../data/patients")

// Get all the Patients
const getAllPatients = () => {
    return patients;
}

// Get Patient by Id
const getPatientbyId = (patientId) => {
    const patient = patients.find((patient) => {
        return patient.id === patientId;
    });

    return patient;
}

// Creation of new patient

const addNewPatient = (patientData) => {

    const newId = patients.length === 0 ? 1 :
        Math.max(...patients.map((patient) => patient.id)) + 1;

    const newPatient = {
        id: newId,
        name: patientData.name,
        age: patientData.age,
        phone: patientData.phone
    }

    patients.push(newPatient);
    return newPatient;
}

module.exports = { getAllPatients, getPatientbyId, addNewPatient };