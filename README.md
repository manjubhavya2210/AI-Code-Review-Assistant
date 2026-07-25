# AI Code Review Assistant 🚀

A full-stack AI-powered web application that analyzes source code using **Google Gemini AI** and provides intelligent code reviews, bug detection, optimization suggestions, complexity analysis, and best-practice recommendations.

Built using **React, Vite, Tailwind CSS, Monaco Editor, Express.js, SQLite, Prisma ORM, JWT Authentication, and Google Gemini AI**.

---

# ✨ Features

- 🔐 Secure JWT Authentication
  - Register
  - Login
  - Logout
  - Forgot Password
  - Reset Password

- 💻 Monaco Code Editor
  - Syntax highlighting
  - Multiple programming languages
  - Copy
  - Paste
  - Clear Editor
  - Theme Support

- 🤖 AI Code Review using Google Gemini
  - Executive Summary
  - Bug Detection
  - Logic Explanation
  - Security Analysis
  - Code Smells
  - Performance Suggestions
  - Best Practices
  - Time Complexity
  - Space Complexity
  - Refactored Code Suggestions
  - Overall Rating

- 📊 Dashboard
  - Total Reviews
  - Average Score
  - Recent Reviews
  - Analytics

- 📜 Review History
  - Search Reviews
  - View Details
  - Delete Reviews
  - Sorting

- 👤 User Profile

- ⚙️ Settings

- 🌙 Dark / Light Theme

- 📱 Fully Responsive Design

---

# 🛠 Tech Stack

## Frontend

- React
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
- JWT Authentication
- bcryptjs
- Prisma ORM
- SQLite
- Google Gemini SDK (@google/genai)
- Helmet
- CORS
- Morgan
- Express Validator
- Express Rate Limit
- Dotenv

---

# 📁 Project Structure

```
AI-Code-Review-Assistant
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── prisma
│   │   ├── schema.prisma
│   │   └── dev.db
│   ├── routes
│   ├── services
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
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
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

## Clone the Repository

```bash
git clone https://github.com/manjubhavya2210/AI-Code-Review-Assistant.git

cd AI-Code-Review-Assistant
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder.

```env
PORT=5000

DATABASE_URL="file:./prisma/dev.db"

JWT_SECRET=your_jwt_secret

JWT_EXPIRE=30d

CLIENT_URL=http://localhost:5173

GEMINI_API_KEY=your_google_gemini_api_key

GEMINI_MODEL=gemini-flash-latest
```

Run backend:

```bash
npm run dev
```

---

## Frontend Setup

Open another terminal.

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```
http://localhost:5173
```

Backend:

```
http://localhost:5000
```

---

# 🌐 API Endpoints

## Authentication

```
POST /api/auth/register

POST /api/auth/login

POST /api/auth/forgot-password

POST /api/auth/reset-password

GET /api/auth/profile
```

---

## Reviews

```
POST /api/review

GET /api/review/history

GET /api/review/:id

DELETE /api/review/:id
```

---

## Profile

```
GET /api/profile
```

---

# 📸 Application Screenshots

Add screenshots inside a folder named:

```
screenshots
```

Example:

```
screenshots/

login.png

dashboard.png

new-review.png

history.png

profile.png
```

Then display them like this:

```markdown
## Login

![Login](screenshots/login.png)

## Dashboard

![Dashboard](screenshots/dashboard.png)

## AI Review

![Review](screenshots/new-review.png)

## Review History

![History](screenshots/history.png)

## Profile

![Profile](screenshots/profile.png)
```

---

# 🚀 Future Improvements

- GitHub Pull Request Integration
- AI Streaming Responses
- Export Review as PDF
- Team Collaboration
- Review Sharing
- Multi-User Workspace
- Code Diff Viewer
- AI Auto Fix Suggestions

---

# 👩‍💻 Author

**Manju Bhavya**

GitHub:

https://github.com/manjubhavya2210

---

# ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

---

# 📄 License

This project is developed for learning, portfolio, and educational purposes.