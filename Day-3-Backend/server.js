// const http = require('http')
// const server = http.createServer((req,res) => {
//     if(req.method === "GET" && req.url === "/")
//     {
//         res.end("Home Page");
//     }

//     else if(req.method === "GET" && req.url === "/users")
//     {
//         res.end("Users Page")
//     }

//     else
//     {
//         res.statusCode = 404;
//         res.end("Route not found");
//     }
// })

// server.listen(3000, ()=> {
//     console.log("Server is Running on port 3000");
// })

// URL Handling

// const http = require('http')
// const server = http.createServer((req,res) => {
//     const url = new URL(req.url, `http:/${req.headers.host}`);;

//     console.log("Full URL: ", url);
//     console.log("Path: ", url.pathname);
//     console.log("Query: ", url.searchParams);

//     res.end("URL Recieved!")
// })

// server.listen(3000, ()=> {
//     console.log("Server is Running on port 3000");
// })

// Request Body 
// const http = require('http')
// const server = http.createServer((req,res) => {
//     if(req.method === "POST" && req.url === "/users")
//     {
//         let body = "";

//         // Data Recieved
//         req.on("data", (chunk) => {
//             body += chunk;
//         });

//         // All Data Recieved
//         req.on("end", () => {
//             console.log("Recieved Body: ");
//             console.log(body);

//             res.end("User Data Recieved !")
//         });
//         return;
//     }
//     res.statusCode = 404
//     res.end("Route not Found");
// })

// server.listen(3000, ()=> {
//     console.log("Server is Running on port 3000");
// })

// Response Type

// const http = require('http')
// const server = http.createServer((req,res) => {
//     if(req.method === "POST" && req.url === "/users")
//     {
//         let body = "";

//         // Data Recieved
//         req.on("data", (chunk) => {
//             body += chunk;
//         });

//         // All Data Recieved
//         req.on("end", () => {
//             console.log("Recieved Body: ");
//             console.log(body);

//             res.statusCode = 201;
//             res.setHeader("content-Type", "application/json");

//             res.end(JSON.stringify({
//                 message: "User Created Successfully",
//                 user: JSON.parse(body)
//             }))

//         });
//         return;
//     }
//     res.statusCode = 404
//     res.end("Route not Found");
// })

// server.listen(3000, ()=> {
//     console.log("Server is Running on port 3000");
// })

// REST API

const http = require('http')

// Temporary Database
let users = [
    {
        id: 1,
        name: "Ram",
        age: 21
    },
    {
        id: 2,
        name: "Sita",
        age: 22
    }
]

const server = http.createServer((req, res) => {

    // URL Handling

    const url = new URL(req.url, `http:/${req.headers.host}`);
    const pathname = url.pathname;

    // Response Header
    res.setHeader("content-type", "application/json");

    // GET all the Users

    if (req.method === "GET" && pathname === "/users") {

        res.statusCode = 200;
        res.end(JSON.stringify(users));
        return;

    }

    // GET a Specific User
    if (req.method === "GET" && pathname.startsWith("/users/")) {
        const id = Number(pathname.split("/")[2]);

        const user = users.find(user => user.id === id)

        if (!user) {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: "User not Found"
            }))
        }


        res.statusCode = 200;
        res.end(JSON.stringify(user));
        return;

    }
    
    if(req.method === "POST" && pathname ==="/users")
    {

        let body = "";

        // Recieve Request Body

        req.on("data", (chunk) => {
            body += chunk;
        });


        // Body Completely Recuievd 
        req.on("end", () => {
            try{
                const data = JSON.parse(body);

                const newUser = {
                    id: users.length+1,
                    name: data.name,
                    age: data.age
                }

                users.push(newUser);
                res.statusCode = 201;

                res.end(JSON.stringify({
                    message: "User Created Successfully !",
                    user: newUser
                }))
            }

            catch(error)
            {
                res.statusCode = 400;
                res.end(JSON.stringify("Invalid JSON Format"));
            }

        })

        return;
    }


    res.statusCode = 404;
    res.end(JSON.stringify({
        message: "Route not found"
    }))
})

server.listen(3000, ()=> {
    console.log("Server is Running on port 3000");
})














