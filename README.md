# Login App (Block 45)

A simple authentication application with **React.js** (frontend), **Express.js** (backend), and **MongoDB**. Users can register and sign in as **Admin** or **Customer**. Passwords are hashed with **bcrypt.js** and stored in MongoDB.

## Features

- **Sign Up (Registration)**  
  - Admin and Customer can create accounts with email, password, and role.  
  - Passwords are hashed with bcrypt.js before being stored.  
  - Duplicate email registration is prevented.

- **Sign In (Login)**  
  - Users sign in with email and password.  
  - Passwords are validated against the hashed value in the database.  
  - Role-based message after login: "Welcome Admin" or "Welcome Customer".

- **Role management**  
  - Role (`admin` or `customer`) is stored at signup and used for the post-login message.

## Technologies

| Layer   | Tech        |
|--------|-------------|
| Frontend | React.js, Axios, Vite |
| Backend  | Express.js, Mongoose |
| Database | MongoDB |
| Security | bcryptjs (password hashing) |

## Project structure

```
FSA-Block-45-Secure-Auth-System/
├── backend/          # Express API
│   ├── config/       # DB connection
│   ├── models/       # User model (Mongoose)
│   ├── routes/       # Auth routes (signup, signin)
│   └── server.js
├── frontend/         # React app (Vite)
│   └── src/
│       ├── api/      # Axios auth calls
│       ├── components/
│       │   ├── SignUp.jsx
│       │   └── SignIn.jsx
│       └── App.jsx
└── README.md
```

## Prerequisites

- **Node.js** (v18 or newer)
- **MongoDB** running locally (or a connection string for a remote instance)

## Setup and run

### 1. MongoDB

Ensure MongoDB is running on your machine (e.g. `mongod` or MongoDB as a service).

### 2. Backend

```bash
cd backend
cp .env.example .env
# Edit .env and set MONGODB_URI if needed (default: mongodb://localhost:27017/auth-app)
npm install
npm start
```

Server runs at **http://localhost:5000**.

### 3. Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

App runs at **http://localhost:3000**. The Vite dev server proxies `/api` to the backend (port 5000).

### 4. Use the app

1. Open http://localhost:3000 in your browser.
2. Use **Sign Up** to register with email, password, and role (Admin or Customer).
3. Use **Sign In** with the same email and password.
4. After a successful login, you will see "Welcome Admin" or "Welcome Customer" depending on your role.

## API (backend)

| Method | Endpoint         | Body                          | Description        |
|--------|------------------|-------------------------------|--------------------|
| POST   | `/auth/signup`   | `{ email, password, role }`   | Register user      |
| POST   | `/auth/signin`   | `{ email, password }`         | Login              |

- **Signup**: `role` must be `"admin"` or `"customer"`. Returns 201 on success; 400 if email already exists or validation fails.
- **Signin**: Returns 200 with a welcome message and user info on success; 401 for invalid credentials.

## Security

- Passwords are hashed with **bcryptjs** (salt rounds applied in the User model) before saving.
- Only non-sensitive user data (e.g. id, email, role) is sent in API responses; the hashed password is never exposed to the frontend.

## Documentation and code

- This README describes setup, structure, and usage.
- Backend and frontend code include brief comments where useful (e.g. route purpose, form behaviour).

