const doctorServices = require("../services/doctorServices")

// Get all Doctors
const getDoctors = (req,res) => {
    const doctors = doctorServices.getAllDoctors();
    res.status(200).json({
        success: true,
        count: doctors.length,
        doctors: doctors
    });
};

// Get Doctor by Id

const getDoctorbyId = (req,res) => {
    const doctorId = Number(req.params.id);
    const doctor = doctorServices.getDoctorbyId(doctorId);

    if(!doctor)
    {
        return res.status(404).json({
            success: false,
            message: "Doctor not found!"
        });
    }
    
    res.status(200).json({
        success: true,
        message: "Here is the requested doctor",
        doctor: doctor
    });
};

// Searching the Doctor

const searchDoctor = (req,res) => {
    const {specialization} = req.query;
    const doctors = doctorServices.searchDoctors(specialization);

    res.status(200).json({
        success: true,
        message: "Here are the Requested Doctors",
        doctors: doctors
    });
}

module.exports = {getDoctors, getDoctorbyId, searchDoctor};