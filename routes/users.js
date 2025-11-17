const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { auth, requireRole } = require('../middlewares/auth');


// ✅ Ruta libre (sin autenticación)
router.get('/public', async (req, res) => {
  try {
    const users = await User.find({}, '-password'); // excluye el campo password
    res.json(users);
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener usuarios' });
  }
});

router.get('/', auth, requireRole('ADMIN'), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.post('/', auth, requireRole('ADMIN'), async (req, res) => {
  const { nombre, email, password, rol } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ nombre, email, password: hashed, rol });
  await user.save();
  res.json(user);
});

router.patch('/:id', auth, requireRole('ADMIN'), async (req, res) => {
  const { rol, activo } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { rol, activo }, { new: true });
  res.json(user);
});

module.exports = router;