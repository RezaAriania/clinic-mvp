const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ثبت نوبت جدید
router.post('/', async (req, res) => {
  try {
    const { patientId, date, status } = req.body;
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

module.exports = router;