const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');
const { auth, requireRole } = require('../middlewares/auth');

router.get('/', auth, async (req, res) => {
  const query = req.user.rol === 'DOCENTE' ? { usuario: req.user.id } : {};
  const reservations = await Reservation.find(query).populate('recurso').populate('usuario');
  res.json(reservations);
});

router.post('/', auth, requireRole('DOCENTE'), async (req, res) => {
  const { recurso, inicio, fin } = req.body;
  const overlap = await Reservation.findOne({
    recurso,
    estado: 'APROBADA',
    inicio: { $lt: new Date(fin) },
    fin: { $gt: new Date(inicio) }
  });
  if (overlap) return res.status(400).json({ msg: 'Recurso ya reservado en ese horario' });

  const reservation = new Reservation({ ...req.body, usuario: req.user.id });
  await reservation.save();
  res.json(reservation);
});

router.patch('/:id', auth, requireRole('GESTOR'), async (req, res) => {
  const reservation = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(reservation);
});

module.exports = router;