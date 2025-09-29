"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewPatient() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    nationalId: '',
    birthDate: '',
  });
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzU5MTMwOTY4LCJleHAiOjE3NTkxMzQ1Njh9.ufhFHH1eayz4SnWY7RgmOqlzcnZWU7kwphzLVKpb0es'; // بعداً از لاگین بگیر
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:4000/patients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        throw new Error('Failed to create patient');
      }
      router.push('/'); // برگشت به صفحه اصلی
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Register New Patient</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="phone" placeholder="Phone" onChange={handleChange} required />
        <input name="nationalId" placeholder="National ID" onChange={handleChange} required />
        <input name="birthDate" type="date" onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}