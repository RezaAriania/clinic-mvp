const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ایجاد بیمار جدید
router.post('/', async (req, res) => {
  try {
    const { name, phone, nationalId, birthDate } = req.body;
    const patient = await prisma.patient.create({
      data: { name, phone, nationalId, birthDate: new Date(birthDate) },
    });
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// دریافت لیست بیماران
router.get('/', async (req, res) => {
  try {
    const patients = await prisma.patient.findMany();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// به روز رسانی اطلاعات بیمار
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, nationalId, birthDate } = req.body;
    const patient = await prisma.patient.update({
      where: { id: parseInt(id) },
      data: { name, phone, nationalId, birthDate: new Date(birthDate) },
    });
    res.json(patient);
  } catch (error) {
    if (error.code === 'P2025') { // خطای Prisma برای رکورد ناموجود
      res.status(404).json({ error: 'Patient not found' });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

// پاک کردن بیمار
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.patient.delete({ where: { id: parseInt(id) } });
    res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Patient not found' });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

// جستجوی بیمار
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query; // پارامتر جستجو (نام یا کد ملی)
    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }
    const patients = await prisma.patient.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { nationalId: { contains: query } },
        ],
      },
    });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// نشان دادن همه نوبت های یک بیمار
router.get('/:id/appointments', async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await prisma.patient.findUnique({
      where: { id: parseInt(id) },
      include: { appointments: true },
    });
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json(patient.appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;