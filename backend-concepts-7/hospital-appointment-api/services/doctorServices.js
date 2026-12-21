const doctors = require("../data/doctors")

// Get all the doctors
const getAllDoctors = () => {
    return doctors;
}

// Get doctors by Id
const getDoctorbyId = (doctorId) => {
    const doctor = doctors.find((doctor) => {
        return doctor.id === doctorId;
    });

    return doctor;
}

// search Doctors 
const searchDoctors = (specialization) => {
    let filteredDoctors = doctors;

    if(specialization)
    {
        filteredDoctors = filteredDoctors.filter((doctor) => {
            return doctor.specialization.toLowerCase() === specialization.toLowerCase()
        })
    }

    return filteredDoctors;
}

module.exports = { getAllDoctors, getDoctorbyId, searchDoctors };