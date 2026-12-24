// Login Check Middleware

const loginCheck = (req, res, next) => {
    const loggedIn = req.query.loggedIn;

    // Main Logic here
    if(loggedIn === "true")
    {
        console.log("User is Authenticated");
        next();
    }

    else
    {
        res.status(401).send("Go Login First");
    }
};

module.exports = loginCheck;