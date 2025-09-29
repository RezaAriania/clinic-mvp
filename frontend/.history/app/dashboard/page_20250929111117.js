"use client";
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState({ appointmentsToday: [], patients: [], totalPaid: 0, totalDebt: 0 });
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzU5MTMwOTY4LCJleHAiOjE3NTkxMzQ1Njh9.ufhFHH1eayz4SnWY7RgmOqlzcnZWU7kwphzLVKpb0es'; // از لاگین بگیر

  useEffect(() => {
    fetch('http://localhost:4000/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setDashboardData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <h2>Appointments Today</h2>
      <ul>
        {dashboardData.appointmentsToday.map((app) => (
          <li key={app.id}>
            {app.patient.name} - {app.date} - {app.status}
          </li>
        ))}
      </ul>
      <h2>Patients</h2>
      <ul>
        {dashboardData.patients.map((patient) => (
          <li key={patient.id}>
            {patient.name} - {patient.nationalId}
          </li>
        ))}
      </ul>
      <h2>Financial Summary</h2>
      <p>Total Paid: {dashboardData.totalPaid}</p>
      <p>Total Debt: {dashboardData.totalDebt}</p>
    </div>
  );
}