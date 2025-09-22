const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());

// روت‌ها
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);

const patientRoutes = require('./routes/patients');
app.use('/patients', patientRoutes);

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