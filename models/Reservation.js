const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recurso: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource' },
  inicio: Date,
  fin: Date,
  proposito: String,
  estado: { type: String, enum: ['PENDIENTE', 'APROBADA', 'RECHAZADA', 'FINALIZADA'], default: 'PENDIENTE' }
});

module.exports = mongoose.model('Reservation', reservationSchema);