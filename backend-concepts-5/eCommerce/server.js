// const express = require('express');
// const productRoutes = require('./routes/productRoutes')

// const app = express();

// // Mounting of Product Router
// app.use("/products", productRoutes);

// app.get("/", (req,res) => {
//     res.send("Welcome to my E-Commerce site");
// })

// app.listen(3000, () => {
//     console.log("The Server is running at Port 3000");
// }) 

// =========================================
// ============ E-COMMERCE SITE ============
// =========================================

const express = require('express')
const logger = require('./middleware/logger')

const productRoutes = require('./routes/productRoutes')
const app = express();

const PORT = 3000;

app.use(express.json());
app.use(logger);

app.use("/products", productRoutes);

app.get("/", (req,res) => {
    res.send("Welcome to my Shop");
});

app.listen(PORT, () => {
    console.log(`The server is running at PORT: ${PORT}`)
})