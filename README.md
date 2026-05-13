  Finance App

A full-stack personal finance and budget tracking application.

 Tech Stack

- Frontend: React + Vite, Recharts, Axios
- Backend: Node.js + Express
- Database: PostgreSQL
- Auth: JWT (JSON Web Tokens)

 Features

- User registration and login
- Income and expense transaction management
- Budget tracking with progress indicators
- Category management
- Dashboard with charts and financial summary

 Project Structure

finance-app/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       └── server.js
├── frontend/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       └── pages/
└── README.md

 Setup Instructions

 1. Clone the repository
git clone https://github.com/Sandun963/Finance-App.git
cd finance-app

 2. Setup Database
- Install PostgreSQL
- Open pgAdmin or psql
- Create database:
  CREATE DATABASE financedb;
- Run the table SQL from schema.sql

 3. Setup Backend
cd backend
npm install

Create .env file:
PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=financedb
JWT_SECRET=yoursecretkey

Run backend:
npm run dev

 4. Setup Frontend
cd frontend
npm install
npm run dev

 5. Open App
Frontend → http://localhost:5173
Backend  → http://localhost:5000