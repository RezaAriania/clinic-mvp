const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  try {
    const { appointmentId, amount, status } = req.body;
    const payment = await prisma.payment.create({
      data: {
        appointmentId: parseInt(appointmentId),
        amount: parseFloat(amount),
        status: status || 'pending',
      },
    });
    res.status(201).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const payments = await prisma.payment.findMany({
      include: { appointment: { include: { patient: true } } },
    });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;