const app = require('./app');

const PORT = 3000;

// Starting the Server
app.listen(PORT, () => {
    console.log(`The Server is running at PORT: ${PORT}`);
})