const express = require('express');
const movieRoutes = require("./routes/movieRoutes")
const logger = require("./middlewares/logger")

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(logger);

app.use("/movies", movieRoutes);

app.get("/", (req,res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Movies API"
    });
});

app.listen(PORT, () => {
    console.log(`The Server is running at Port ${PORT}`);
});