"use client";
import { useEffect, useState } from 'react';

export default function Home() {
  const [patients, setPatients] = useState([]);
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzU4OTY1NTM3LCJleHAiOjE3NTg5NjkxMzd9.sees8f0bVdoq3K7dhHSJ6T-Z_kHJ8HSnI7EnQsmXnZY'; // بعداً از لاگین می‌گیرید

  useEffect(() => {
    fetch('http://localhost:4000/patients', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setPatients(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Clinic MVP - Patients</h1>
      <ul>
        {patients.map((patient) => (
          <li key={patient.id}>
            {patient.name} - {patient.nationalId}
          </li>
        ))}
      </ul>
    </div>
  );
}