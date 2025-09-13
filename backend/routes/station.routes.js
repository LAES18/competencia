import express from 'express';
import Station from '../models/station.model.js';

const router = express.Router();

// Crear estación
router.post('/', async (req, res) => {
  try {
    const { name, type, location, lat, lng } = req.body;
    const station = await Station.create({ name, type, location, lat, lng });
    res.status(201).json(station);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear estación', error: err.message });
  }
});

// Listar estaciones
router.get('/', async (req, res) => {
  try {
    const stations = await Station.findAll();
    res.json(stations);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener estaciones', error: err.message });
  }
});

export default router;
