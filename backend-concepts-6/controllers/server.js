const express = require('express')
const studentRoutes = require("./routes/studentRoutes")
const logger = require("./middleware/logger")

const app = express();
const PORT = 3000;

app.use(logger);

app.use("/students", studentRoutes);

app.get("/", (req,res) => {
    res.send("Here is the Student Portal");
});

app.listen(PORT, () => {
    console.log(`The server is running at PORT ${PORT}`);
})