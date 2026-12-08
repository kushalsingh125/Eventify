
require('dotenv').config({ path: require('path').resolve(__dirname, '.env') });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const aiRoutes = require('./routes/ai');
const authRoutes = require('./routes/auth.js');
const eventRoutes = require('./routes/events.js');
const bookingRoutes = require('./routes/booking.js');

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);

// Serve React frontend
const frontendPath = path.join(__dirname, '../client/dist');

app.use(express.static(frontendPath));

// React Router fallback
app.get(/.*/, (req, res, next) => {
    res.sendFile(path.join(frontendPath, 'index.html'), (err) => {
        if (err) next(err);
    });
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
