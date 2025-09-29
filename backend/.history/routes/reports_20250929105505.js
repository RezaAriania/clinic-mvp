const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// گرفتن لیست پرداخت ها و بدی ها
router.get('/payments', async (req, res) => {
  try {
    const payments = await prisma.payment.findMany({
      include: { appointment: { include: { patient: true } } },
    });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// گرفتن وضعیت مالی کلی (جمع پرداخت ها و بدی ها)
router.get('/summary', async (req, res) => {
  try {
    const summary = await prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: 'paid' },
    });
    const debts = await prisma.payment.aggregate({
      _sum: { amount: true },
      where: { status: 'pending' },
    });
    res.json({
      totalPaid: summary._sum.amount || 0,
      totalDebt: debts._sum.amount || 0,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;