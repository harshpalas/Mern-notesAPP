# Notes App

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing personal notes. This application allows users to securely register, log in, and manage their private notes with a modern, responsive user interface.

## Features

- **User Authentication**: Secure Sign Up and Login functionality using JWT (JSON Web Tokens).
- **Private Notes**: Users can only access and manage their own notes.
- **Create Notes**: Add new notes with a title and content.
- **Delete Notes**: Remove notes with a confirmation prompt to prevent accidental deletion.
- **Responsive Design**: Works seamlessly on desktop and mobile devices.
- **Modern UI**: Clean and user-friendly interface.

## Tech Stack

### Frontend
- **React**: UI library for building the interface.
- **Vite**: Fast build tool and development server.
- **React Router**: For client-side routing and navigation.
- **Axios**: For making HTTP requests to the backend.
- **CSS**: Custom responsive styling.

### Backend
- **Node.js & Express**: Server-side runtime and framework.
- **MongoDB & Mongoose**: Database and Object Data Modeling (ODM).
- **JWT (jsonwebtoken)**: For secure user authentication.
- **Bcryptjs**: For hashing user passwords.
- **Cors**: To handle Cross-Origin Resource Sharing.

## Prerequisites

Before running this project, ensure you have the following installed:
- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)

## Getting Started

### 1. Clone the Repository

\\\ash
git clone <repository-url>
cd notes-app
\\\

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

\\\ash
cd backend
npm install
\\\

Create a \.env\ file in the \ackend\ directory with the following variables:

\\\env
PORT=5000
MONGO_URI=mongodb://localhost:27017/notesapp
JWT_SECRET=your_super_secret_key
\\\

Start the backend server:

\\\ash
npm run dev
\\\
The server will start on \http://localhost:5000\.

### 3. Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:

\\\ash
cd frontend
npm install
\\\

Start the frontend development server:

\\\ash
npm run dev
\\\
The application will be available at \http://localhost:5173\.

## Project Structure

\\\
notes-app/
 backend/         # Node.js/Express Server
    config/      # Database configuration
    controllers/ # Request handlers
    middleware/  # Auth middleware
    models/      # Mongoose models
    routes/      # API routes
    server.js    # Entry point

 frontend/        # React Client
     src/
        api/     # Axios setup
        components/
        pages/
        App.jsx
     package.json
\\\

## API Endpoints

### Auth
- \POST /api/auth/register\ - Register a new user
- \POST /api/auth/login\ - Login user

### Notes
- \GET /api/notes\ - Get all notes for the logged-in user
- \POST /api/notes\ - Create a new note
- \DELETE /api/notes/:id\ - Delete a specific note

## License

This project is open source and available under the [MIT License](LICENSE).
