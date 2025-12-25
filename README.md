📝 Notes App (MERN Stack)

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing personal notes.
Users can securely register, log in, and manage their private notes with a clean and modern UI.

🚀 Features

🔐 User Authentication
Secure Sign Up and Login using JWT (JSON Web Tokens).

🗒 Private Notes
Each user can only view and manage their own notes.

➕ Create Notes
Add notes with a title and content.

🗑 Delete Notes
Remove notes easily (with safety checks in UI).

📱 Responsive Design
Works smoothly on desktop and mobile devices.

🎨 Modern UI
Simple, clean, and beginner-friendly interface.

🛠 Tech Stack
Frontend

React – UI library

Vite – Fast development server & bundler

React Router DOM – Client-side routing

Axios – API requests

CSS – Styling

Backend

Node.js – JavaScript runtime

Express.js – Backend framework

MongoDB – NoSQL database

Mongoose – MongoDB ODM

JWT (jsonwebtoken) – Authentication

bcryptjs – Password hashing

CORS – Cross-origin request handling

✅ Prerequisites

Make sure you have installed:

Node.js

MongoDB
 (Local or MongoDB Atlas)

⚙ Getting Started
1️⃣ Clone the Repository
git clone <repository-url>
cd notes-app

2️⃣ Backend Setup

Navigate to the backend folder and install dependencies:

cd backend
npm install


Create a .env file inside the backend folder:

PORT=5000
MONGO_URI=mongodb://localhost:27017/notesapp
JWT_SECRET=your_super_secret_key


Start the backend server:

npm run dev


Backend will run at:

http://localhost:5000

3️⃣ Frontend Setup

Open a new terminal and run:

cd frontend
npm install
npm run dev


Frontend will run at:

http://localhost:5173

📁 Project Structure
notes-app/
├── backend/                 # Node.js + Express server
│   ├── config/              # Database configuration
│   ├── controllers/         # Request handlers
│   ├── middleware/          # Authentication middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── .env                 # Environment variables
│   └── server.js            # Entry point
│
├── frontend/                # React client
│   ├── src/
│   │   ├── api/             # Axios configuration
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # App pages
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json

🔗 API Endpoints
Authentication

POST /api/auth/register → Register new user

POST /api/auth/login → Login user

Notes

GET /api/notes → Get all notes of logged-in user

POST /api/notes → Create a new note

DELETE /api/notes/:id → Delete a note
