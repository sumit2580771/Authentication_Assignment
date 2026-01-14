# JWT Authentication System

Full-stack JWT authentication with React frontend and Node.js/Express backend.

## Project Structure

```
Assignment/
├── Backend/     # Express API with JWT auth
└── Frontend/    # React + Vite + Tailwind CSS
```

## Setup

### Backend
```bash
cd Backend
npm install
```

Create `.env` file:
```
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
MONGODB_URI=your_mongodb_connection_string
```

Start server:
```bash
npm start
```

### Frontend
```bash
cd Frontend
npm install
npm run dev
```

## Features

- User signup with password hashing (bcrypt)
- User login with JWT token generation
- Protected routes with JWT verification
- MongoDB database integration
- Responsive UI with Tailwind CSS
