import { useEffect, useState } from 'react';

export default function Home() {
  const [patients, setPatients] = useState([]);
  const token = 'your-jwt-token'; // بعداً از لاگین می‌گیرید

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