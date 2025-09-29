// routes/payments.js
const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  try {
    const { appointmentId, amount, status } = req.body;
    if (!appointmentId || !amount) {
      return res.status(400).json({ error: 'appointmentId and amount are required' });
    }
    if (status && !['paid', 'pending'].includes(status)) {
      return res.status(400).json({ error: 'Status must be paid or pending' });
    }
    const appointment = await prisma.appointment.findUnique({ where: { id: parseInt(appointmentId) } });
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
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

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.payment.delete({ where: { id: parseInt(id) } });
    res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Payment not found' });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

module.exports = router;