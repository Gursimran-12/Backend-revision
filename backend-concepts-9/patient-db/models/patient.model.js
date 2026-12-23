
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    age: {
        type: Number,
        required: true,
        min: 0,
        max: 120,
    },
    disease: {
        type: String,
        required: true,
        trim: true,
    },
});

module.exports = mongoose.model("Patient", patientSchema);
