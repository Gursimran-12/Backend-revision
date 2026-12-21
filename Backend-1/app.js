// created and performed the write operation 
const fs = require('fs')
// fs.writeFile('example.txt', 'Text to be Inserted', (err) => {
//     if(err)
//     {
//         console.log(err);
//     }
// });

// Read operation
// fs.readFile('example.txt', 'utf-8', (err,data) => {
//     if(err)
//     {
//         console.log(err);
//     }
//     console.log("The data present in the file is: " , data);
// });

// Deletion 
// fs.unlink('example.txt', (err) => {
//     if(err)
//     {
//         console.log(err)
//     }
//     console.log("File deleted!");
// });

// The Global objects 
// console.log 
// global.console.log("Hello world!");
// console.log("Hello Again!");

// global.process.stdout.write("Text to be inserted here! \n");
// process.stdout.write("Again using Stdout \n");

// global.process.stdin.on('data', (input) => {
//     console.log(input.toString().trim())
//     process.exit();
// })

// Readline Module
// const readline = require('readline')
// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

// rl.question("What is your Name ?", (answer) => {
//     console.log(answer);
//     rl.close();
// })

// Paths and utils 
// const path = require('path')
// console.log(path.basename(__filename));
// console.log(__filename);

// join()
// console.log(path.join(__dirname, './path/app.js'));


// utils
// const util = require('util')
// util.log(path.basename(__filename));

// Custom Modules 
// logger.js

const loggerMessage = require('./logger')
loggerMessage("This is the message from App.js File");
console.log("Log File name is: ", loggerMessage.config.logFilename);

const {config} = require('./logger') // destrtucting
console.log("Log file name is: ", config.logFilename);
