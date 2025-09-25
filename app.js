const express = require('express');
const paymentRoute = require('./routes/paymentRoute'); // Adjust path as needed
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// Middleware to parse incoming request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'))

// Routes
app.use('/', paymentRoute);

// Error handling middleware (optional but recommended)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
});

