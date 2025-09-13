import express from 'express';
import Membership from '../models/membership.model.js';
import User from '../models/user.model.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Crear membresía (pago, solo usuario autenticado)
router.post('/', authenticateToken, async (req, res) => {
  try {
    // El userId debe venir del token, no del body
    const userId = req.user.id;
    const { type, price, startDate, endDate } = req.body;
    // Validar que no tenga una membresía activa
    const active = await Membership.findOne({ where: { userId, status: 'activa' } });
    if (active) {
      return res.status(400).json({ message: 'Ya tienes una membresía activa' });
    }
  const membership = await Membership.create({ userId, type, price, startDate, endDate, status: 'activa' });
  res.status(201).json({ message: 'Membresía creada', membership });
  } catch (err) {
    res.status(500).json({ message: 'Error al crear membresía', error: err.message });
  }
});

// Obtener membresías de un usuario
router.get('/user/:userId', async (req, res) => {
  try {
    const memberships = await Membership.findAll({ where: { userId: req.params.userId } });
    res.json(memberships);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener membresías', error: err.message });
  }
});

// Obtener membresía activa de un usuario (requiere autenticación)
router.get('/active', authenticateToken, async (req, res) => {
  try {
    const membership = await Membership.findOne({ where: { userId: req.user.id, status: 'activa' } });
    if (!membership) return res.json(null);
    res.json(membership);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener membresía activa', error: err.message });
  }
});

export default router;
