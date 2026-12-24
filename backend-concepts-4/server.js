// const express = require('express')
// const app = express();

// // Getting Request
// // app.get("/", (req,res) => {
// //     res.send("Hello from Express");
// // });

// // Routing 
// // app.get("/", (req,res) => {
// //     res.send("Welcome to College Management System");
// // });

// // // Student Routes
// // app.get("/students", (req,res) => {
// //     res.send("Here are all the Students");
// // })

// // // Student with specific Id
// // app.get("/students/:id", (req,res) => {
// //     res.send(`Here is the student with the ${req.params.id}`)
// // })


// // Request Objects 
// app.use(express.json());
// // app.get("/students/:id", (req,res)=> {
// //     console.log("HTTP Method: ", req.method);
// //     console.log("URL: ", req.url);
// //     console.log("Id: ", req.params.id);
// //     console.log("Query: ", req.query);
// //     console.log("User Agent: ", req.headers["user-agent"]);
// //     console.log("Request IP: ", req.ip);

// //     res.send("Request Recieved successfully");
// // })


// app.get("/students", (req,res) => {
//     res.status(200).json({
//         message: "Student Fetched !"
//     });
// });


// app.get("/bleach", (req,res) => {
//     res.redirect("/bleach_tybw");
// });

// app.get("/bleach_tybw", (req,res) => {
//     res.end("This is the new Route");
// });


// app.get("/", (req,res) => {
//     res.set("X-My-Header", "Hello");
//     res.send("Response Sent");
// })




// // Server Listening
// app.listen(3000, ()=> {
//     console.log("Server is running on port 3000");
// });


// =========================================
// First Middleware 
// =========================================

// const express = require('express')
// const app = express();

// const firstMiddleware = (req, res, next) => {
//     console.log("Middleware Executed!");
//     next();
// }

// // Global Middleware 
// app.use(firstMiddleware);


// // Route
// app.get("/", (req,res) => {
//     res.send("Welcome to Home Page");
// });

// // Port
// app.listen(3000, () => {
//     console.log("The server is running at port 3000");
// })


// =================================
// Product Related Example
// =================================

// const express = require('express');
// const logger = require('./middleware/logger.js');
// const loginCheck = require('./middleware/loginInfoCheck')

// const app = express();
// const PORT = 3000;

// // Global Middleware
// app.use(logger);

// // Home Route
// app.get("/", (req,res) => {
//     res.send("Welcome to my E-Commerce Website");
// });

// // Products Route
// app.get("/products", (req,res) => {
//     res.json(
//         {
//             message: "Here are the Products: ",
//             products: [
//                 {
//                     id: 101,
//                     name: "MacBook",
//                     price: 200000
//                 },

//                 {
//                     id: 102,
//                     name: "IPhone",
//                     price: 100000
//                 },

//                 {
//                     id: 103,
//                     name: "Ipad",
//                     price: 85000
//                 },

//             ]
//         });
// });

// // Single Product

// app.get("/products/:id", (req,res) => {
//     const productId = req.params.id;
//     res.send(`You are viewing products ${productId}`);
// });

// // Cart Route with Middleware
// app.get("/cart", loginCheck, (req,res) => {
//     res.send("Welcome to your Shopping Cart");
// });

// // Checkout Page with Middleware

// app.get("/checkout", loginCheck, (req,res) => {
//     res.send("Welcome to Checkout Page");
// });

// // Port
// app.listen(PORT, () => {
//     console.log(`The server is running at Port ${PORT}`);
// })

// =================================
// College Portal Related Example
// =================================

// const express = require('express');
// const logger = require('./middleware/logger.js');
// const adminCheck = require('./middleware/adminCheck')

// const app = express();
// const PORT = 3000;

// // Global Middleware
// app.use(express.json());
// app.use(logger);

// // Home Route
// app.get("/", (req,res) => {
//     res.send("Welcome to College Portal");
// });

// // Students Route
// app.get("/students", (req,res) => {
//     res.json(
//         {
//             message: "Here are the Students: ",
//             students: [
//                 {
//                     id: 101,
//                     name: "Gojo",
//                     age: 27
//                 },

//                 {
//                     id: 102,
//                     name: "Geto",
//                     age: 28
//                 },

//                 {
//                     id: 103,
//                     name: "Yuji",
//                     age: 19
//                 },

//             ]
//         });
// });

// // Single Product

// app.get("/students/:id", (req,res) => {
//     const studentId = req.params.id;
//     res.send(`You are viewing Student ${studentId}`);
// });

// // Admin Route with Middleware
// app.get("/admin", adminCheck, (req,res) => {
//     res.send("Welcome to Admin Page");
// });

// // Port
// app.listen(PORT, () => {
//     console.log(`The server is running at Port ${PORT}`);
// })


