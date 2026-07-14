<p align="center">
  <img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=fff" alt="Express"/>
  <img src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=fff" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Cloudinary-3448C5?logo=cloudinary&logoColor=fff" alt="Cloudinary"/>
  <img src="https://img.shields.io/badge/Nodemailer-30B980?logo=gmail&logoColor=fff" alt="Nodemailer"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff" alt="Vite"/>
</p>

# FileShareApp — Secure File Upload & Sharing

A full-stack file sharing service that lets users upload, store on Cloudinary, and share files via email-based deletion PINs.

## Architecture

```mermaid
graph TB
    USER[User] --> UI[React 19 + Vite Frontend]
    UI --> API[Express 5 API]
    API --> AUTH{Authentication}
    AUTH --> MONGO[(MongoDB)]
    API --> UPLOAD[Upload Handler]
    UPLOAD --> MULTER[Multer]
    UPLOAD --> CLOUDINARY[Cloudinary CDN]
    API --> EMAIL[Nodemailer]
    EMAIL --> PIN[Deletion PIN Email]
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Tailwind CSS, Lucide React |
| **Backend** | Node.js, Express 5, Mongoose 9 |
| **Database** | MongoDB Atlas |
| **Media** | Cloudinary (via Multer + streamifier) |
| **Email** | Nodemailer (deletion PIN delivery) |

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/upload` | — | Upload file (returns URL + deletion PIN) |
| GET | `/api/files` | — | List all uploaded files |
| DELETE | `/api/files/:id` | PIN | Delete file with deletion PIN |
| GET | `/api/files/:id` | — | Get file metadata |

## Quick Start

```bash
# Clone
git clone https://github.com/Tochiiy/FileShareApp.git
cd FileShareApp

# Backend
cd backend
npm install
# Create .env: PORT, MONGO_URI, CLOUDINARY_*, EMAIL_*, FRONTEND_URL
npm run dev

# Frontend
cd ../frontend
npm install
# Create .env: VITE_API_URL=http://localhost:5000
npm run dev
```

## Project Structure

```
FileShareApp/
├── backend/                  # Express API
│   ├── server.js             # Entry point
│   ├── config/               # DB, Cloudinary config
│   ├── models/               # Mongoose schemas
│   ├── routes/               # file routes
│   └── middleware/            # Auth middleware
└── frontend/                 # React SPA
    └── src/                  # Components, pages, styles
```

## Features

- **File upload** to Cloudinary CDN with automatic optimization
- **Email-based deletion** — each upload generates a PIN sent to the uploader's email
- **File listing** with metadata (name, size, type, date)
- **Secure PIN verification** before file deletion
- **Responsive UI** with Tailwind CSS
