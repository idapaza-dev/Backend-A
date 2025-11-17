const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'Token no proporcionado' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ msg: 'Token inválido' });
  }
};

const requireRole = (role) => (req, res, next) => {
  if (req.user.rol !== role) return res.status(403).json({ msg: 'Acceso denegado' });
  next();
};

module.exports = { auth, requireRole };