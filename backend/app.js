import express from 'express';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const prisma = PrismaClient();

// Middleware
app.use(express.json());

// Prisma Connection test
async function testDb() {
  try {
    await prisma.$connect();
    console.log('Database connected');
  } catch (err) {
    console.error('Database connection error:', err);
  }
}
testDb();


// Route test
app.get('/', (req, res) => {
    res.json({ message: "Welcome to Clinic MVP API" });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
