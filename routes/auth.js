const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !user.activo) return res.status(401).json({ msg: 'Credenciales inválidas' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ msg: 'Credenciales inválidas' });

  const token = jwt.sign({ id: user._id, rol: user.rol }, process.env.JWT_SECRET);
  res.json({ token, rol: user.rol });
});

module.exports = router;