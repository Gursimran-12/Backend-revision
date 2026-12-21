// Logger Middleware

const logger = (req,res,next) => {
    console.log("============ New Log ================")
    console.log("The Method is: ", req.method);
    console.log("The URL is: ", req.url);

    next();
}

// Exporting the Module 
module.exports = logger;