import express, { json } from 'express';
import { config } from 'dotenv';

config();

const app = express();
const port = process.env.PORT || 3000;

app.use(json());

// روت‌ها
import userRoutes from './routes/users.js';
app.use('/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Clinic MVP API!' });
});

// تست اتصال دیتابیس
import { PrismaClient } from '@prisma/client';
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