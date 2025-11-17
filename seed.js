import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Resource from './models/Resource.js';
import Reservation from './models/Reservation.js';
import connectDB from './config/db.js';

dotenv.config();
await connectDB();

const seed = async () => {
  await User.deleteMany();
  await Resource.deleteMany();
  await Reservation.deleteMany();

  const password = await bcrypt.hash('123456', 10);

  const admin = await User.create({ nombre: 'Admin', email: 'admin@udi.com', password, rol: 'ADMIN', activo: true });
  const gestor = await User.create({ nombre: 'Gestor', email: 'gestor@udi.com', password, rol: 'GESTOR', activo: true });
  const docente = await User.create({ nombre: 'Docente', email: 'docente@udi.com', password, rol: 'DOCENTE', activo: true });

  const sala = await Resource.create({ nombre: 'Sala Innovación 1', tipo: 'SALA', capacidad: 10, estado: 'DISPONIBLE' });
  const equipo = await Resource.create({ nombre: 'Kit Arduino 01', tipo: 'EQUIPO', estado: 'DISPONIBLE' });

  await Reservation.create({
    usuario: docente._id,
    recurso: sala._id,
    inicio: new Date('2025-11-18T10:00:00'),
    fin: new Date('2025-11-18T12:00:00'),
    proposito: 'Reunión de proyecto',
    estado: 'PENDIENTE'
  });

  console.log('✅ Seed completado');
  process.exit();
};

seed();