
import express from 'express';
import { Op } from 'sequelize';
import BikeUsage from '../models/bikeusage.model.js';
import Bike from '../models/bike.model.js';
import Membership from '../models/membership.model.js';

const router = express.Router();

// Reporte de CO₂ reducido por el proyecto
router.get('/co2', async (req, res) => {
  try {
    const { from, to } = req.query;
    const where = {};
    if (from && to) {
      where.startTime = { [Op.between]: [new Date(from), new Date(to)] };
    }
    const usages = await BikeUsage.findAll({ where });
    // 0.21 kg CO2/km, simular 2 km por uso
    const totalKm = usages.length * 2;
    const totalCO2 = totalKm * 0.21;
    res.json({ usos: usages.length, km: totalKm, co2: totalCO2 });
  } catch (err) {
    res.status(500).json({ message: 'Error en el reporte de CO₂', error: err.message });
  }
});

// Reporte de ingresos por uso de bicicletas (por membresías)
router.get('/income', async (req, res) => {
  try {
    const { from, to } = req.query;
    const where = {};
    if (from && to) {
      where.startDate = { [Op.between]: [new Date(from), new Date(to)] };
    }
    const memberships = await Membership.findAll({ where });
    const total = memberships.reduce((sum, m) => sum + m.price, 0);
    res.json({ total, count: memberships.length });
  } catch (err) {
    res.status(500).json({ message: 'Error en el reporte de ingresos', error: err.message });
  }
});

// Reporte de bicicletas usadas por periodo
router.get('/bikes-used', async (req, res) => {
  try {
    const { from, to } = req.query;
    const where = {};
    if (from && to) {
      where.startTime = { [Op.between]: [new Date(from), new Date(to)] };
    }
    const usages = await BikeUsage.findAll({ where, include: [Bike] });
    // Agrupar por bicicleta
    const report = usages.reduce((acc, usage) => {
      const code = usage.Bike ? usage.Bike.code : 'Desconocido';
      acc[code] = (acc[code] || 0) + 1;
      return acc;
    }, {});
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: 'Error en el reporte', error: err.message });
  }
});

export default router;
