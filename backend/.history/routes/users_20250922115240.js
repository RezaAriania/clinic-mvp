import { Router } from 'express';
const router = Router();
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// ثبت کاربر جدید
router.post('/', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const user = await prisma.user.create({
      data: { username, password, role },
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// لیست همه کاربران
router.get('/', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;