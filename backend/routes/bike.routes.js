import express from 'express';
import Bike from '../models/bike.model.js';
import Station from '../models/station.model.js';

const router = express.Router();

// Crear bicicleta
router.post('/', async (req, res) => {
  try {
    const { code, type, status, StationId } = req.body;
    const bike = await Bike.create({ code, type, status, StationId });
    res.status(201).json(bike);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear bicicleta', error: err.message });
  }
});

// Listar bicicletas (opcionalmente por estación)
router.get('/', async (req, res) => {
  try {
    const { stationId } = req.query;
    const where = stationId ? { StationId: stationId } : {};
    const bikes = await Bike.findAll({ where, include: ['Station'] });
    res.json(bikes);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener bicicletas', error: err.message });
  }
});

export default router;
