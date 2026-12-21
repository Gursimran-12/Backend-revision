const appointmentServices = require('../services/appointmentServices')

// Get all Appointments 
const getAllAppointment = (req,res) => {

    const appointments = appointmentServices.getAllAppointment();

    res.status(200).json({
        success: true,
        count: appointments.length,
        appointments: appointments
    });

};

// Get Appointment By Id
const getAppointmentbyId = (req,res) => {
    const appointmentId = Number(req.params.id);

    const appointment = appointmentServices.getAppointmentById(appointmentId);

    if(!appointment)
    {
        return res.status(404).json({
            success: false,
            message: "Appointment not found",
        })
    }

    res.status(200).json({
        success: true,
        message: "Here is the required Appointment:",
        appointment: appointment
    })
};

// Create Appointment 
const createAppointment = (req,res) => {
    const result = appointmentServices.createAppointment(req.body);

    if(result.error)
    {
        return res.status(400).json({
            success: false,
            message: result.error
        })
    };

    res.status(201).json({
        success: true,
        message: "New Appointment Created",
        appointment: result.appointment
    })
}

// Cancel Appointment 

const cancelAppointment = (req,res) => {
    const appointmentId = Number(req.params.id)

    const result = appointmentServices.cancelAppointment(appointmentId);

    if(result.error)
    {
        return res.status(404).json({
            success: false,
            message: result.error
        })
    }

    res.status(200).json({
        status: true,
        message: result.appointment
    })
}


module.exports = {getAllAppointment, getAppointmentbyId, createAppointment, cancelAppointment}
