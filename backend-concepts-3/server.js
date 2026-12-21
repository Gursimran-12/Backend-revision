const express = require('express')
const app = express();

// Getting Request
// app.get("/", (req,res) => {
//     res.send("Hello from Express");
// });

// Routing 
// app.get("/", (req,res) => {
//     res.send("Welcome to College Management System");
// });

// // Student Routes
// app.get("/students", (req,res) => {
//     res.send("Here are all the Students");
// })

// // Student with specific Id
// app.get("/students/:id", (req,res) => {
//     res.send(`Here is the student with the ${req.params.id}`)
// })


// Request Objects 
app.use(express.json());
// app.get("/students/:id", (req,res)=> {
//     console.log("HTTP Method: ", req.method);
//     console.log("URL: ", req.url);
//     console.log("Id: ", req.params.id);
//     console.log("Query: ", req.query);
//     console.log("User Agent: ", req.headers["user-agent"]);
//     console.log("Request IP: ", req.ip);

//     res.send("Request Recieved successfully");
// })


app.get("/students", (req,res) => {
    res.status(200).json({
        message: "Student Fetched !"
    });
});


app.get("/bleach", (req,res) => {
    res.redirect("/bleach_tybw");
});

app.get("/bleach_tybw", (req,res) => {
    res.end("This is the new Route");
});


app.get("/", (req,res) => {
    res.set("X-My-Header", "Hello");
    res.send("Response Sent");
})




// Server Listening
app.listen(3000, ()=> {
    console.log("Server is running on port 3000");
});