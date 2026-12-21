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
];

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    // Response Header
    res.setHeader("content-type", "application/json");

    // GET/users
    if (req.method === "GET" && pathname === "/users") {
        res.statusCode = 200;
        res.end(JSON.stringify(users));
        return
    }

    // GET/users/:id
    if (req.method === "GET" && pathname.startsWith("/users/")) {
        const id = Number(pathname.split("/")[2]);
        const user = users.find(user => user.id === id);

        if (!user) {
            res.status = 404;
            res.end(JSON.stringify({
                message: "User not Found"
            })
            );
            return;
        }

        res.statusCode = 200;
        res.end(JSON.stringify(user));

        return;
    }

    // POST

    if (req.method === "POST" && pathname === "/users") {
        let body = "";

        // Recieve Request Body
        req.on("data", (chunk) => {
            body += chunk;
        });

        // Body Completely Recieved
        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                const newUser = {
                    id: users.length + 1,
                    name: data.name,
                    age: data.age
                };

                users.push(newUser);
                res.statusCode = 201;

                res.end(JSON.stringify({
                    message: "User Created!",
                    user: newUser
                })
                );
            }

            catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: "Invalid JSON"
                })
                );
            }
        })
        return;
    }

    if (req.method === "PUT" && pathname.startsWith("/users/")) {
        const id = Number(pathname.split("/")[2]);
        const user = users.find(user => user.id === id);

        if (!user) {
            res.statusCode = 404;
            res.end(JSON.stringify({
                message: "Users not Found"
            })
            );
            return;
        }

        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                user.name = data.name;
                user.age = data.age;

                res.statusCode = 200;
                res.end(JSON.stringify({
                    message: "User Updated",
                    user: user
                })
                );
            }
            catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({
                    message: "Invalid JSON"
                })
                );
            }
        });
        return;
    }

    if (req.method === "DELETE" && pathname.startsWith("/users/")) {
        const id = Number(pathname.split("/")[2]);
        const userIndex = users.findIndex(user => user.id === id);

        if (userIndex === -1) {
            res.statusCode = 404;
            res.end(
                JSON.stringify({
                    message: "User not Found"
                })
            );
            return;
        }
        const deletedUser = users.splice(userIndex, 1)[0];
        res.statusCode = 200;

        res.end(JSON.stringify({
            message: "User Deleted",
            user: deletedUser
        }))

        return;
    }

    res.statusCode = 404;
    res.end(JSON.stringify({
        message: "Route not Found"
    }))
});

server.listen(3000, () => {
    console.log("Server Running!")
})