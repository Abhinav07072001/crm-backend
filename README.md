# CRM Backend – Lead Management System

## Project Overview

This project is a REST API-based CRM (Customer Relationship Management) system built using Node.js, Express.js, and MongoDB.

It allows employees/counselors to register, log in, view public enquiries, claim leads, and manage their assigned enquiries securely using JWT authentication.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- dotenv

## Features

- Employee registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Public enquiry submission without authentication
- View all unclaimed enquiries
- Claim an enquiry
- Prevent multiple employees from claiming the same enquiry
- View enquiries assigned to the logged-in employee

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/Abhinav07072001/crm-backend.git
cd crm-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/crm_database
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

Make sure MongoDB is running before starting the server.

### 4. Start the server

```bash
node src/server.js
```

Server runs at:

`http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register employee |
| POST | `/api/auth/login` | Employee login |
| GET | `/api/auth/profile` | Get logged-in employee profile |

### Enquiries

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/enquiries` | Not required | Submit a public enquiry |
| GET | `/api/enquiries/unclaimed` | Required | Get all unclaimed enquiries |
| PATCH | `/api/enquiries/:id/claim` | Required | Claim an enquiry |
| GET | `/api/enquiries/my-leads` | Required | Get enquiries assigned to the logged-in employee |

## Sample Enquiry Request

**POST** `/api/enquiries`

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "courseInterest": "Full Stack Development",
  "message": "Interested in joining the course"
}
```

## Authentication

Protected endpoints require a JWT token.

Add the following header in Postman:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Testing

The APIs can be tested using Postman.

Recommended testing flow:

1. Register an employee.
2. Log in and obtain the JWT token.
3. Submit an enquiry using the public API.
4. Fetch unclaimed enquiries.
5. Claim an enquiry using its ID.
6. Fetch your assigned leads.
7. Verify that the claimed enquiry is no longer available in the unclaimed list.

## Author

Abhinav Dixit

GitHub: https://github.com/Abhinav07072001/crm-backend