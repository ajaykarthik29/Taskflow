# TaskFlow – MERN Stack Task Management Application

TaskFlow is a web-based task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It helps users organize, manage, and track their daily tasks through a simple and user-friendly dashboard.

## Features

- **User Authentication:** User registration and login.
- **Task Management:** Create, view, update, and delete tasks.
- **Task Status:** Mark tasks as pending or completed.
- **Priority Management:** Assign High, Medium, or Low priority to tasks.
- **Due Dates:** Set deadlines for tasks.
- **Dashboard:** View and manage tasks in one place.
- **Search and Filtering:** Find tasks and filter them based on their status.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| Database ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| API Communication | Axios |
| Routing | React Router |
| Icons | Lucide React |
| Styling | CSS |
| Development Tool | Vite |

## Project Structure

```text
Taskflow/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── TaskCard.jsx
│       │   └── TaskModal.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   └── server.js
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ajaykarthik29/Taskflow.git
cd Taskflow
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the exact environment variable names expected by the backend source code. Never upload your actual `.env` file or secrets to GitHub.

Start the backend:

```bash
npm.cmd run dev
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd client
npm install
npm.cmd run dev
```

Open the local development URL displayed by Vite in your browser.

## Application Modules

### 1. User Authentication
Allows users to register and log in securely. Passwords are hashed using bcryptjs, and JWT is used for authentication.

### 2. Task Management
Allows authenticated users to create, view, edit, and delete their tasks.

### 3. Priority Management
Tasks can be assigned one of three priority levels:
- High
- Medium
- Low

### 4. Task Status Management
Users can update tasks between pending and completed states.

### 5. Dashboard
Provides a centralized interface for managing tasks, viewing task statistics, searching, and filtering tasks.

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/tasks` | Retrieve user tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id` | Update task status |
| DELETE | `/api/tasks/:id` | Delete a task |

Task endpoints require valid authentication.

## Database

TaskFlow uses MongoDB Atlas to store application data.

**User Collection**
- User name
- Email address
- Hashed password

**Task Collection**
- User ID
- Task title
- Description
- Status
- Priority
- Due date
- Created and updated timestamps

## Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected task API routes.
- User-specific task access.
- Environment variables for sensitive configuration.

## Future Enhancements

- Email and push notifications for upcoming deadlines.
- Task categories and tags.
- Calendar-based task management.
- Team collaboration and task sharing.
- Dark mode.
- Advanced task analytics.

## Author

**Ajay Karthik**

GitHub: [@ajaykarthik29](https://github.com/ajaykarthik29)

## Repository

[TaskFlow – GitHub Repository](https://github.com/ajaykarthik29/Taskflow)

---

*TaskFlow – Organize your work. Track your progress. Get things done.*