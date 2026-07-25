# 🤖 AI Code Review Assistant

An AI-powered full-stack web application that analyzes source code using **Large Language Models (LLMs)** via **OpenRouter** and provides detailed code reviews, bug detection, optimization suggestions, security analysis, complexity analysis, and refactored code recommendations.

Built with **React, Vite, Tailwind CSS, Monaco Editor, Express.js, Prisma ORM, SQLite, JWT Authentication, and OpenRouter (Google Gemini 2.5 Flash).**

---

## 📌 Features

### 🔐 Authentication

- User Registration
- Secure Login
- Logout
- JWT Authentication
- Forgot Password
- Reset Password

### 💻 Code Editor

- Monaco Editor
- Syntax Highlighting
- Multiple Programming Languages
- Copy Code
- Paste Code
- Clear Editor
- Responsive Layout

### 🤖 AI Code Review

- Executive Summary
- Overall Code Score
- Bug Detection
- Logic Explanation
- Performance Analysis
- Security Analysis
- Code Quality Review
- Best Practice Suggestions
- Time Complexity Analysis
- Space Complexity Analysis
- Refactored Code
- Final Verdict

### 📊 Dashboard

- Total Reviews
- Average Score
- Recent Reviews
- User Statistics

### 📜 Review History

- View Previous Reviews
- Search Reviews
- Delete Reviews
- Sort Reviews

### 👤 User Profile

- Profile Management

### 🎨 User Interface

- Modern Responsive Design
- Mobile Friendly
- Clean Dashboard
- Tailwind CSS Styling

---

# 🏗 Architecture

```
                    React + Vite Frontend
                             │
                             │ REST API
                             ▼
                    Express.js Backend
                             │
                             ▼
                 OpenRouter API Gateway
                             │
                             ▼
             Google Gemini 2.5 Flash Model
                             │
                             ▼
                 Prisma ORM + SQLite Database
```

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Monaco Editor
- React Markdown
- Framer Motion
- React Hook Form
- Lucide React
- React Hot Toast

---

## Backend

- Node.js
- Express.js
- Prisma ORM
- SQLite
- JWT Authentication
- bcryptjs
- OpenAI SDK
- OpenRouter API
- Express Validator
- Express Rate Limit
- Helmet
- Morgan
- CORS
- Dotenv

---

# 📁 Project Structure

```
AI-Code-Review-Assistant
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── prisma
│   │   ├── schema.prisma
│   │   └── dev.db
│   ├── routes
│   ├── services
│   │   └── aiService.js
│   ├── validators
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   ├── utils
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── README.md
└── package.json
```

---

# 🚀 Supported Languages

- JavaScript
- TypeScript
- Python
- Java
- C
- C++
- Go
- Rust
- HTML
- CSS
- SQL

---

# ⚡ Local Installation

## Prerequisites

- Node.js (v18 or later)
- npm

---

## Clone Repository

```bash
git clone https://github.com/manjubhavya2210/AI-Code-Review-Assistant.git

cd AI-Code-Review-Assistant
```

---

## Install Dependencies

### Backend

```bash
cd backend

npm install
```

### Frontend

```bash
cd ../frontend

npm install
```

---

## Configure Environment Variables

Create a file named:

```
backend/.env
```

Add the following:

```env
PORT=5000

DATABASE_URL="file:./prisma/dev.db"

JWT_SECRET=your_jwt_secret

JWT_EXPIRE=30d

CLIENT_URL=http://localhost:5173

OPENROUTER_API_KEY=your_openrouter_api_key

OPENROUTER_MODEL=google/gemini-2.5-flash
```

---

## Setup Database

```bash
cd backend

npx prisma generate

npx prisma migrate dev
```

---

## Start Backend

```bash
npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

## Start Frontend

Open another terminal.

```bash
cd frontend

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 🌐 API Endpoints

## Authentication

```
POST   /api/auth/register

POST   /api/auth/login

POST   /api/auth/forgot-password

POST   /api/auth/reset-password

GET    /api/auth/profile
```

---

## AI Review

```
POST   /api/review
```

---

## Review History

```
GET      /api/review/history

GET      /api/review/:id

DELETE   /api/review/:id
```

---

## User Profile

```
GET /api/profile
```

---

# 📸 Screenshots

Create a folder named:

```
screenshots
```

Add screenshots such as:

```
screenshots/
│
├── login.png
├── register.png
├── dashboard.png
├── editor.png
├── review.png
├── history.png
├── profile.png
```

Display them like this:

```markdown
## Login

![Login](screenshots/login.png)

---

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## AI Review

![Review](screenshots/review.png)

---

## Review History

![History](screenshots/history.png)

---

## Profile

![Profile](screenshots/profile.png)
```

---

# 🚀 Future Enhancements

- AI Streaming Responses
- Export Review as PDF
- GitHub Repository Integration
- Pull Request Review
- Team Collaboration
- Review Sharing
- Multi-Language Translation
- Code Comparison
- AI Auto-Fix Suggestions
- Cloud Deployment

---

# 👩‍💻 Author

**Chakka Aishitha**

B.Tech – Computer Science

GitHub: https://github.com/manjubhavya2210

---

# ⭐ Show Your Support

If you found this project useful, consider giving it a ⭐ on GitHub.

---

# 📄 License

This project is created for educational, learning, and portfolio purposes.