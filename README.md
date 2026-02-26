# 🚀 Full Stack Task Manager Application

A complete Full Stack Task Management application built with the MERN stack.

This project includes authentication, task CRUD operations, pagination, and a responsive frontend UI.



 🛠 Tech Stack

# Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router

# Backend
- Node.js
- Express.js
- MongoDB (MongoDB Atlas)
- JWT Authentication
- Mongoose



 ✨ Features

- User Registration & Login
- JWT Authentication (Access & Refresh Tokens)
- Protected Routes
- Create, Read, Update, Delete Tasks
- Task Status Update
- Search Tasks
- Paginated Task Listing
- Responsive UI Design
- Secure Cookie-based Authentication



 📂 Project Structure
 project-root/
│
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middlewares/
│ └── server.js
│
├── frontend/
│ ├── src/
│ └── vite.config.js
│
└── README.md




# 2️⃣ Backend Setup


cd backend
npm install
npm run dev


Server runs on:

http://localhost:3000




# 3️⃣ Frontend Setup


cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173




 🔐 Authentication Flow

- User logs in
- Backend generates JWT tokens
- Tokens stored securely (httpOnly cookies)
- Protected routes require authentication middleware



 📦 API Endpoints

# Auth
- POST `/api/users/register`
- POST `/api/users/login`
- POST `/api/users/logout`

# Tasks
- GET `/api/tasks`
- POST `/api/tasks`
- PATCH `/api/tasks/:id`
- DELETE `/api/tasks/:id`



 📊 Pagination Example


GET /api/tasks?page=1&limit=5


Response includes:
- tasks
- totalTasks
- totalPages
- currentPage



 🧠 Learning Outcomes

- Built full authentication system
- Implemented protected routes
- Integrated frontend & backend
- Managed state with React
- Implemented pagination & search
- Handled CORS & cookies in production
- Deployed full stack application



 👨‍💻 Author

Ashu Verma
