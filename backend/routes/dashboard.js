const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  try {
    // نوبت‌های امروز
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const appointmentsToday = await prisma.appointment.findMany({
      where: {
        date: {
          gte: today,
          lt: tomorrow,
        },
      },
      include: { patient: true },
    });

    // لیست بیماران
    const patients = await prisma.patient.findMany();

    // وضعیت مالی
    const summary = await prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: 'paid' },
    });
    const debts = await prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: 'pending' },
    });

    res.json({
      appointmentsToday,
      patients,
      totalPaid: summary._sum.amount || 0,
      totalDebt: debts._sum.amount || 0,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;