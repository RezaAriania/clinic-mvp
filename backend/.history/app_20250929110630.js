const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); // اضافه کردن cors
const authMiddleware = require('./middleware/auth');
const reportRoutes = require('./routes/reports');
const dashboardRoutes = require('./routes/dashboard');



dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// فعال کردن CORS برای همه درخواست‌ها (یا محدود به http://localhost:3000)
app.use(cors({
  origin: 'http://localhost:3000', // پورت فرانت‌اند
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

// روت‌ها
const userRoutes = require('./routes/users');
const patientRoutes = require('./routes/patients');
const appointmentRoutes = require('./routes/appointments');
const paymentRoutes = require('./routes/payments');
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);
app.use('/users', authMiddleware, userRoutes);
app.use('/patients', authMiddleware, patientRoutes);
app.use('/appointments', authMiddleware, appointmentRoutes);
app.use('/payments', authMiddleware, paymentRoutes);
app.use('/reports', authMiddleware, reportRoutes);
app.use('/dashboard', authMiddleware, dashboardRoutes);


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