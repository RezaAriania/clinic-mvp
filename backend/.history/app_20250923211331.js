const express = require('express');
const dotenv = require('dotenv');
const authMiddleware = require('./middleware/auth');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// روت‌ها
const userRoutes = require('./routes/users');
const patientRoutes = require('./routes/patients');
const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointments');
const paymentRoutes = require('./routes/payments');
app.use('/auth', authRoutes);
app.use('/users', authMiddleware, userRoutes);
app.use('/patients', authMiddleware, patientRoutes);
app.use('/appointments', authMiddleware, appointmentRoutes);
app.use('/payments', authMiddleware, paymentRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Clinic MVP API!' });
});

// تست اتصال دیتابیس
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function testDb() {
  try {
    await prisma.$connect();
    console.log('Database connected');
  } catch (err) {
    console.error('Database connection error:', err);
  }
}
testDb();

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});