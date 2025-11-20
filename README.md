# MERN Referral System

A complete MERN stack application with user registration and referral system.

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   └── Config.js
│   ├── routes/
│   │   └── referralRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Register.js
    │   │   └── ApplyReferral.js
    │   ├── App.js
    │   ├── api.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file with your MongoDB URI if needed (default is localhost)

4. Seed the config collection (run this once):
```bash
# Start MongoDB shell
mongosh

# Use the database
use referral_system

# Insert config document
db.config.insertOne({ rewardCoins: 50 })

# Exit
exit
```

5. Start the backend server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React app:
```bash
npm start
```

Frontend will run on http://localhost:3000

## API Endpoints

### POST /api/register
Register a new user and generate referral code.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "referralCode": "JOHN12345",
    "coins": 0
  }
}
```

### POST /api/apply-referral
Apply a referral code to earn coins.

**Request:**
```json
{
  "userId": "user_id_here",
  "referralCode": "JOHN12345"
}
```

**Response:**
```json
{
  "message": "Referral applied successfully",
  "user": {
    "id": "...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "coins": 50,
    "usedReferral": true
  }
}
```

## Features

- User registration with unique email validation
- Automatic referral code generation (4 letters + 5 digits)
- Apply referral codes to earn coins
- Validation: Cannot use own code, cannot apply twice
- Reward coins fetched from config collection
- Clean UI with React Router navigation

## Database Schema

### User Model
- name: String
- email: String (unique)
- password: String
- referralCode: String (unique)
- coins: Number (default: 0)
- usedReferral: Boolean (default: false)

### Config Model
- rewardCoins: Number
