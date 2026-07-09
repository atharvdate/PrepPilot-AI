# PrepPilot AI

PrepPilot AI is a full-stack web application that helps users prepare for technical interviews by generating personalized interview questions and detailed concept explanations using Large Language Models (LLMs).

The application allows users to create interview preparation sessions based on their target role, experience level, and topics of interest. All sessions are securely stored and can be revisited anytime.

**Live Demo**

https://prep-pilot-ai-kohl.vercel.app

## Features

- User authentication using JWT
- Secure registration and login
- Profile image upload
- AI-generated interview questions
- AI-powered concept explanations
- Create and manage interview preparation sessions
- Save interview history
- Pin important questions
- Responsive user interface

---

## Tech Stack

### Frontend

- React.js
- Vite
- Axios
- React Router

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- Multer

### AI Integration

- OpenRouter API
- Large Language Models (LLMs)

### Deployment

- Vercel
- Render
- MongoDB Atlas

---

## Project Structure

```
PrepPilot-AI
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── uploads
│   └── server.js
│
├── frontend
│   └── interview-prep-app
│       ├── src
│       ├── public
│       └── package.json
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/atharvdate/PrepPilot-AI.git

cd PrepPilot-AI
```

### Backend

```bash
cd backend

npm install

npm run dev
```

Create a `.env` file inside the backend folder.

```env
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

OPENROUTER_API_KEY=your_openrouter_api_key
```

### Frontend

```bash
cd frontend/interview-prep-app

npm install

npm run dev
```

---

## Application Workflow

1. Register a new account.
2. Log in securely.
3. Create an interview preparation session.
4. Enter the target role, experience level, and preferred topics.
5. Generate AI-based interview questions.
6. Use the "Learn More" option to understand concepts in depth.
7. Save sessions for future revision.

---

## Future Improvements

- Mock interview mode
- Voice-based interview practice
- Difficulty levels
- AI interview feedback
- Progress tracking
- Export sessions as PDF

---

## Author

Atharv Date

GitHub

https://github.com/atharvdate
