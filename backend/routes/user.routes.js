import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Obtener todos los usuarios (solo admin)
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener usuarios', error: err.message });
  }
});

// Eliminar usuario (solo admin)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({ message: 'No puedes eliminarte a ti mismo' });
    }
    const deleted = await User.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json({ message: 'Usuario eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar usuario', error: err.message });
  }
});

// Registro
router.post('/register', async (req, res) => {
  try {
    const { name, lastname, email, password, dpi, birthdate, phone, photo } = req.body;
    const userExists = await User.findOne({ where: { email } });
    if (userExists) return res.status(400).json({ message: 'Email ya registrado' });
    const hashedPassword = await bcrypt.hash(password, 10);
    // Verificar si es el primer usuario
    const userCount = await User.count();
    const role = userCount === 0 ? 'admin' : 'user';
    const user = await User.create({ name, lastname, email, password: hashedPassword, role, dpi, birthdate, phone, photo });
    res.status(201).json({ message: 'Usuario registrado', user: { id: user.id, name, lastname, email, role } });
  } catch (err) {
    res.status(500).json({ message: 'Error en el registro', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Usuario no encontrado' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Contraseña incorrecta' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ message: 'Login exitoso', token, user: { id: user.id, name: user.name, lastname: user.lastname, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Error en el login', error: err.message });
  }
});

// Crear usuario (solo admin, puede elegir rol)
router.post('/admin-create', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { name, lastname, email, password, role, dpi, birthdate, phone, photo } = req.body;
    if (!['user', 'admin'].includes(role)) return res.status(400).json({ message: 'Rol inválido' });
    const userExists = await User.findOne({ where: { email } });
    if (userExists) return res.status(400).json({ message: 'Email ya registrado' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, lastname, email, password: hashedPassword, role, dpi, birthdate, phone, photo });
    res.status(201).json({ message: 'Usuario creado', user: { id: user.id, name, lastname, email, role } });
  } catch (err) {
    res.status(500).json({ message: 'Error al crear usuario', error: err.message });
  }
});

export default router;
