const appointments = require('../data/appointments')
const patients = require('../data/patients')
const doctors = require('../data/doctors')

// Get all the appointments
const getAllAppointment = () => {
    return appointments;
};


// Get appointment By Id
const getAppointmentById = (appointmentId) => {
    const appointment = appointments.find((appointment) => {
        return appointment.id === appointmentId;
    });

    return appointment
};

// Create Appointment 
const createAppointment = (appointmentData) => {
    const patient = patients.find((patient) => {
        return patient.id === Number(appointmentData.patientId);
    });

    if(!patient)
    {
        return {
            error: "Patient not found"
        };
    }

    const doctor = doctors.find((doctor) => {
        return doctor.id === Number(appointmentData.doctorId);
    });

    if(!doctor)
    {
        return{
            error: "Doctor is not free for you"
        };
    }

    if(!doctor.available)
    {
        return {
            error: "Doctor not available"
        };
    }

    const newId = appointments.length === 0 ? 1 : 
    Math.max(...appointments.map((appointment) => 
        { return appointment.id} )) + 1;

    const newAppointment = {
        id: newId,
        patientId: appointmentData.patientId,
        doctorId: appointmentData.doctorId,
        date: appointmentData.time,
        reason: appointmentData.reason,
        status: "scheduled"
        
    };

    appointments.push(newAppointment);
    return(
        {
            appointment: newAppointment
        }
    );
}

// Cancel Appointment 
const cancelAppointment = (appointmentId) => {
    const appointment = appointments.find((appointment) => {
        return appointment.id === appointmentId
    })

    if(!appointment)
    {
        return {
            error: "Appointment not found"
        }
    };

    appointment.status = "Cancelled";
    return {
        appointment: appointment 
    };
};

module.exports = {getAllAppointment, getAppointmentById, createAppointment, cancelAppointment}

