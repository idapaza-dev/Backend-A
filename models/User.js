const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nombre: String,
  email: { type: String, unique: true },
  password: String,
  rol: { type: String, enum: ['ADMIN', 'GESTOR', 'DOCENTE'], default: 'DOCENTE' },
  activo: { type: Boolean, default: true }
});

module.exports = mongoose.model('User', userSchema);