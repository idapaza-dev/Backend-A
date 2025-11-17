const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const { auth, requireRole } = require('../middlewares/auth');

router.get('/', auth, async (req, res) => {
  const resources = await Resource.find();
  res.json(resources);
});

router.post('/', auth, requireRole('GESTOR'), async (req, res) => {
  const resource = new Resource(req.body);
  await resource.save();
  res.json(resource);
});

router.patch('/:id', auth, requireRole('GESTOR'), async (req, res) => {
  const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(resource);
});

module.exports = router;