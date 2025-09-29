"# clinic-mvp"

# Clinic MVP

A simple clinic management system built with Node.js, Express, Prisma, PostgreSQL, and JWT authentication.

## Setup

1. Clone the repository:
   bash
   git clone https://github.com/RezaAriania/clinic-mvp.git
   cd clinic-mvp/backend

   API Endpoints
   Authentication

POST /auth/register

Description: Register a new user (admin or secretary).
Body: { "username": "string", "password": "string", "role": "admin|secretary" }
Response: 201 (user data)
Errors: 400 (invalid input, duplicate username)

POST /auth/login

Description: Login and get JWT token.
Body: { "username": "string", "password": "string" }
Response: 200 { "token": "jwt-token" }
Errors: 401 (invalid credentials)

Users

GET /users

Description: Get list of users (protected).
Header: Authorization: Bearer <token>
Response: 200 (array of users)
Errors: 401 (no/invalid token)

Patients

POST /patients

Description: Create a new patient (protected).
Header: Authorization: Bearer <token>
Body: { "name": "string", "phone": "string", "nationalId": "string", "birthDate": "YYYY-MM-DD" }
Response: 201 (patient data)
Errors: 400 (invalid input), 401 (no/invalid token)

GET /patients

Description: Get list of patients (protected).
Header: Authorization: Bearer <token>
Response: 200 (array of patients)
Errors: 401 (no/invalid token)

PUT /patients/:id

Description: Update a patient (protected).
Header: Authorization: Bearer <token>
Body: { "name": "string", "phone": "string", "nationalId": "string", "birthDate": "YYYY-MM-DD" }
Response: 200 (updated patient)
Errors: 400 (invalid input), 404 (patient not found), 401 (no/invalid token)

DELETE /patients/:id

Description: Delete a patient (protected).
Header: Authorization: Bearer <token>
Response: 204
Errors: 404 (patient not found), 401 (no/invalid token)

Appointments

POST /appointments

Description: Create a new appointment (protected).
Header: Authorization: Bearer <token>
Body: { "patientId": number, "date": "YYYY-MM-DDTHH:MM:SSZ", "status": "active|cancelled|done" }
Response: 201 (appointment data)
Errors: 400 (invalid input), 401 (no/invalid token)

GET /appointments

Description: Get list of appointments with patient info (protected).
Header: Authorization: Bearer <token>
Response: 200 (array of appointments)
Errors: 401 (no/invalid token)

### Patients

- **GET /patients/search**
  - Description: Search patients by name or national ID (protected).
  - Header: `Authorization: Bearer <token>`
  - Query: `query=string`
  - Response: 200 (array of patients)
  - Errors: 400 (missing query), 401 (no/invalid token)

### Appointments

- **PUT /appointments/:id**

  - Description: Update an appointment (protected).
  - Header: `Authorization: Bearer <token>`
  - Body: `{ "date": "YYYY-MM-DDTHH:MM:SSZ", "status": "active|cancelled|done" }`
  - Response: 200 (updated appointment)
  - Errors: 404 (appointment not found), 401 (no/invalid token)

- **GET /appointments/today**
  - Description: Get today's appointments with patient info (protected).
  - Header: `Authorization: Bearer <token>`
  - Response: 200 (array of appointments)
  - Errors: 401 (no/invalid token)

### Payments

- **POST /payments**

  - Description: Create a new payment (protected).
  - Header: `Authorization: Bearer <token>`
  - Body: `{ "appointmentId": number, "amount": number, "status": "paid|pending" }`
  - Response: 201 (payment data)
  - Errors: 400 (invalid input), 401 (no/invalid token)

- **GET /payments**
  - Description: Get list of payments with appointment and patient info (protected).
  - Header: `Authorization: Bearer <token>`
  - Response: 200 (array of payments)
  - Errors: 401 (no/invalid token)

### Appointments

- **POST /appointments**
  - Description: Create a new appointment (protected).
  - Header: `Authorization: Bearer <token>`
  - Body: `{ "patientId": number, "date": "YYYY-MM-DDTHH:MM:SSZ", "status": "active|cancelled|done" }`
  - Response: 201 (appointment data)
  - Errors: 400 (invalid input), 404 (patient not found), 401 (no/invalid token)

### Payments

- **POST /payments**
  - Description: Create a new payment (protected).
  - Header: `Authorization: Bearer <token>`
  - Body: `{ "appointmentId": number, "amount": number, "status": "paid|pending" }`
  - Response: 201 (payment data)
  - Errors: 400 (invalid input), 404 (appointment not found), 401 (no/invalid token)
