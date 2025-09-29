"use client";
import { useEffect, useState } from 'react';

export default function Home() {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState(null); // برای نمایش خطاها
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzU5MTMwOTY4LCJleHAiOjE3NTkxMzQ1Njh9.ufhFHH1eayz4SnWY7RgmOqlzcnZWU7kwphzLVKpb0es'; // توکن جدید از POST /auth/login

  useEffect(() => {
    fetch('http://localhost:4000/patients', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        // مطمئن شو که data یه آرایه است
        setPatients(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error('Error:', err.message);
        setError(err.message);
        setPatients([]); // در صورت خطا، آرایه بیماران رو خالی کن
      });
  }, []);

  return (
    <div>
      <h1>Clinic MVP - Patients</h1>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {patients.length === 0 && !error ? <p>No patients found</p> : (
        <ul>
          {patients.map((patient) => (
            <li key={patient.id}>
              {patient.name} - {patient.nationalId}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}