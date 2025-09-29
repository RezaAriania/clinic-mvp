const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ثبت نوبت جدید
router.post('/', async (req, res) => {
  try {
    const { patientId, date, status } = req.body;
    if (!patientId || !date) {
      return res.status(400).json({ error: 'patientId and date are required' });
    }
    if (status && !['active', 'cancelled', 'done'].includes(status)) {
      return res.status(400).json({ error: 'Status must be active, cancelled, or done' });
    }
    const patient = await prisma.patient.findUnique({ where: { id: parseInt(patientId) } });
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    const appointment = await prisma.appointment.create({
      data: {
        patientId: parseInt(patientId),
        date: new Date(date),
        status: status || 'active',
      },
    });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// لیست نوبت ها به همراه اطلاعات بیماران
router.get('/', async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: { patient: true }, // اطلاعات بیمار رو هم برگردون
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// بروزرسانی نوبت
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { date, status } = req.body;
    const appointment = await prisma.appointment.update({
      where: { id: parseInt(id) },
      data: { date: date ? new Date(date) : undefined, status },
    });
    res.json(appointment);
  } catch (error) {
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Appointment not found' });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

// دریافت نوبت های امروز
router.get('/today', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const appointments = await prisma.appointment.findMany({
      where: {
        date: {
          gte: today,
          lt: tomorrow,
        },
      },
      include: { patient: true },
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// حذف نوبت
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.appointment.delete({ where: { id: parseInt(id) } });
    res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Appointment not found' });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

module.exports = router;