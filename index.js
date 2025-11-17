const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Rutas

app.use('/auth', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/resources', require('./routes/resources'));
app.use('/reservations', require('./routes/reservations'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));