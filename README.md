# File Sharing App

A full-stack file sharing application where users can upload files, share them with other users or via secure links, and download files with proper authorization.

---

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- Multer (file uploads)

---

## Features

### File Upload
- Upload files (PDF, images, CSV)
- Bulk uploads supported
- File metadata stored (name, size, type, upload date)

### File Sharing
- Share files with specific users
- Share files via secure, expiring links
- Only authenticated users can access shared files

### Security & Access Control
- JWT-based authentication
- Files are private by default
- Access allowed only for:
  - File owner
  - Explicitly shared users
  - Valid, non-expired share links
- All downloads are authorized server-side

### Bonus Features
- Share link expiration
- Role-based sharing (owner / viewer)

---

## Live Demo

Frontend: https://nua-assignment-yunfwlp29-shubhams-projects-17595800.vercel.app/  
Backend: https://nua-assignment-q17s.onrender.com/ 

### Test Account
Email : Shubham@gmail.com  
password : Test@123 

### Second Account
Email : Aditya@gmail.com  
password : Test@123 


## local setup

### Backend Setup
cd backend  
npm install  
npm run dev

Create a .env file 

PORT=5000  
MONGO_URI=your_mongo_uri  
JWT_SECRET=your_secret  
FRONTEND_URL=http://localhost:5173


## Frontend Setup
cd frontend  
npm install  
npm run dev  


