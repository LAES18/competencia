import express from 'express';
import User from '../models/user.model.js';
import UserPoint from '../models/userpoint.model.js';
import Reward from '../models/reward.model.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Obtener puntos del usuario autenticado
router.get('/points', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    let userPoint = await UserPoint.findOne({ where: { UserId: userId } });
    if (!userPoint) {
      userPoint = await UserPoint.create({ UserId: userId, points: 0 });
    }
    res.json({ points: userPoint.points });
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener puntos', error: err.message });
  }
});

// Ranking de usuarios por puntos
router.get('/ranking', authenticateToken, async (req, res) => {
  try {
    const ranking = await User.findAll({
      include: [{ model: UserPoint, attributes: ['points'] }],
      order: [[UserPoint, 'points', 'DESC']],
      attributes: ['id', 'name', 'lastname'],
      limit: 10
    });
    res.json(ranking.map(u => ({
      id: u.id,
      name: u.name,
      lastname: u.lastname,
      points: u.UserPoint ? u.UserPoint.points : 0
    })));
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener ranking', error: err.message });
  }
});

// Obtener recompensas
router.get('/rewards', authenticateToken, async (req, res) => {
  try {
    const rewards = await Reward.findAll();
    res.json(rewards);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener recompensas', error: err.message });
  }
});

// Reclamar recompensa (simulado)
router.post('/claim', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { rewardId } = req.body;
    const userPoint = await UserPoint.findOne({ where: { UserId: userId } });
    const reward = await Reward.findByPk(rewardId);
    if (!userPoint || !reward) return res.status(404).json({ message: 'No encontrado' });
    if (userPoint.points < reward.required) return res.status(400).json({ message: 'No tienes suficientes puntos' });
    // Aquí se podría registrar la recompensa reclamada
    res.json({ message: 'Recompensa reclamada (simulado)' });
  } catch (err) {
    res.status(500).json({ message: 'Error al reclamar recompensa', error: err.message });
  }
});

export default router;