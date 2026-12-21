// Custom Module

const fs = require('fs')
const logMessage = (message) => {
    fs.appendFile('app.txt', message + '\n' , (err) => {
        if(err)
        {
            console.log(err);
        }
        else
        {
            console.log("Information Saved");
        }
    });
};

// logMessage("This is second time, we are running logger.js");
module.exports = logMessage;
module.exports.config = {
    logFilename: "app.txt",
    logDirectory: "./"
}
