import express from 'express';
import BikeUsage from '../models/bikeusage.model.js';
import User from '../models/user.model.js';
import Bike from '../models/bike.model.js';

const router = express.Router();

// Registrar uso de bicicleta
router.post('/', async (req, res) => {
  try {
    const { userId, bikeId, startTime, endTime } = req.body;
    const usage = await BikeUsage.create({ userId, bikeId, startTime, endTime });
    res.status(201).json(usage);
  } catch (err) {
    res.status(500).json({ message: 'Error al registrar uso', error: err.message });
  }
});

// Obtener histórico de uso de bicicleta
router.get('/', async (req, res) => {
  try {
    const usages = await BikeUsage.findAll({
      include: [
        { model: User, attributes: ['id', 'name', 'lastname', 'email'] },
        { model: Bike, attributes: ['id', 'code', 'type'] }
      ],
      order: [['startTime', 'DESC']]
    });
    res.json(usages);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener histórico', error: err.message });
  }
});

export default router;
