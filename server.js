// server.js

const express = require('express');
const bodyParser = require('body-parser');

const eventRoutes = require('./routes/events');
const bookingRoutes = require('./routes/bookings');

const app = express();

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// Route handlers
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
