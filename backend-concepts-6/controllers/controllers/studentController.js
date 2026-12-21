const getStudent = (req,res) => {
    res.status(200).json({
        success: true,
        message: "Student's Information: ",
        student: {
            id:1,
            name: "Ram",
            course: "CSE"
        }
    });
};

module.exports = { getStudent }