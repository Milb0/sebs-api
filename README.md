# 🎟️ Smart Event Booking System (SEBS) API

A RESTful backend API for managing events and bookings, built with Node.js, Express, and MongoDB. This project covers the User Module and Event Management Module.

## Features

- JWT-based authentication (register & login)
- Role-based access control (User, Organizer, Admin)
- Organizers can create and manage events
- Image upload support for events using Multer
- Event approval system (admin must approve events)
- Public event browsing with filters (category, status)
- Profile management (view & update)
- Ban protection for suspended accounts

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js + Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | ODM for MongoDB |
| JWT (jsonwebtoken) | Authentication |
| bcryptjs | Password hashing |
| express-validator | Input validation |
| Multer | Image uploads |

## Project Structure

```
sebs-api/
├── src/
│   ├── config/
│   │   └── db.js                ← MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    ← Register & login with roles
│   │   ├── userController.js    ← Profile management
│   │   └── eventController.js   ← Event CRUD
│   ├── middleware/
│   │   ├── authMiddleware.js    ← JWT + role authorization
│   │   └── uploadMiddleware.js  ← Multer image upload
│   ├── models/
│   │   ├── User.js              ← User schema with roles
│   │   └── Event.js             ← Event schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── eventRoutes.js
│   ├── uploads/                 ← Stored event images
│   └── app.js                   ← Entry point
├── .env                         ← Environment variables (not included)
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Milb0/sebs-api.git
cd sebs-api
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

4. Run the server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | not needed | Register as user or organizer |
| POST | /api/auth/login | not needed | Login and get JWT token |

### User Profile
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | /api/users/profile | needed | Get logged-in user profile |
| PUT | /api/users/profile | needed | Update name or email |

### Events
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | /api/events | not needed | Get all approved events |
| GET | /api/events?category=concert | not needed | Filter by category |
| GET | /api/events?status=upcoming | not needed | Filter by status |
| GET | /api/events/:id | not needed | Get a single event |
| POST | /api/events | Need Organizer role | Create a new event (with image) |
| PUT | /api/events/:id |  Need Organizer role  | Update own event |
| DELETE | /api/events/:id |  Need Organizer role  | Delete own event |

## 👥 Roles

| Role | What they can do |
|---|---|
| **user** | Browse events, manage profile |
| **organizer** | Everything above + create/update/delete own events |
| **admin** | Full access (assign via MongoDB directly) |

To register as an organizer, include `"role": "organizer"` in the register request. Admin role cannot be self-assigned for security reasons.

## Testing

Import the Postman collection included in the repository to test all endpoints.

### Register as Organizer Example
```json
POST /api/auth/register
{
  "name": "Ilyes",
  "email": "organizer@example.com",
  "password": "123456",
  "role": "organizer"
}
```

### Create Event Example
```
POST /api/events
Authorization: Bearer <organizer_token>
Content-Type: multipart/form-data

title: My Concert
description: An amazing concert in Algiers
category: concert
date: 2026-08-01
location: Algiers Arena
tags: music, live
image: (attach image file)
```

> Note: New events require admin approval before appearing in public listings.
