const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  nombre: String,
  tipo: { type: String, enum: ['SALA', 'EQUIPO'] },
  capacidad: Number,
  estado: { type: String, enum: ['DISPONIBLE', 'FUERA_DE_SERVICIO'], default: 'DISPONIBLE' }
});

module.exports = mongoose.model('Resource', resourceSchema);