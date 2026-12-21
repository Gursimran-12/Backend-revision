const getStudent = (req,res) => {
    res.status(200).json({
        success: true,
        message: "Student Information Added!",
        student: {
            id: 1,
            name:"Gurpartap",
            course: "CSE"
        }
    });
};

module.exports = {getStudent};