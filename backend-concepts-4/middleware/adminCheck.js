const adminCheck = (req,res,next) => {
    const role = req.query.role;

    if(role === "admin")
    {
        console.log("The Person is authorized as Admin");
        next();
    }
    else
    {
        res.status(403).json({
            message: "Access Denied, you are not the right Person.You don't have any luxury to view this page"
        });
    }
}

module.exports = adminCheck;