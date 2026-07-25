# 🚀 AI Code Review Assistant

An AI-powered full-stack web application that analyzes source code and generates intelligent code reviews using **OpenRouter AI (Google Gemini 2.5 Flash)**.

The application helps developers identify bugs, improve code quality, understand performance implications, detect potential security issues, and receive optimized code suggestions through an easy-to-use web interface.

---

# ✨ Features

- 🔐 Secure JWT Authentication
- 👤 User Registration & Login
- 🤖 AI-Powered Code Review
- 💻 Monaco Code Editor with Syntax Highlighting
- 📋 Supports Multiple Programming Languages
- 🐞 Bug Detection & Fix Suggestions
- ⚡ Performance Analysis
- 🔒 Security Recommendations
- 🧹 Code Quality & Best Practices
- 📈 Time & Space Complexity Analysis
- 🔄 Refactored Code Suggestions
- 📜 Review History
- 📊 User Dashboard
- 🌙 Dark & Light Theme
- 🛡️ Secure Express Backend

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
- React Hot Toast
- Framer Motion

## Backend

- Node.js
- Express.js
- SQLite
- Prisma ORM
- JWT Authentication
- bcryptjs
- OpenRouter API
- Google Gemini 2.5 Flash
- OpenAI SDK
- Helmet
- Express Validator
- Express Rate Limit
- Morgan
- CORS
- dotenv

---

# 📂 Project Structure

```
AI-Code-Review-Assistant
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── prisma
│   ├── routes
│   ├── services
│   ├── validators
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   ├── services
│   │   ├── utils
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# 🌍 Supported Languages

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

# ⚙️ Installation

## Clone Repository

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

Create a `.env` file.

```env
PORT=5000

DATABASE_URL="file:./dev.db"

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173

OPENROUTER_API_KEY=your_api_key

OPENROUTER_MODEL=google/gemini-2.5-flash
```

Initialize Prisma:

```bash
npx prisma db push
```

Run Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Application runs at

```
http://localhost:5173
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| GET | /api/auth/profile | Get Profile |

---

## Code Review

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/review | Generate AI Review |
| GET | /api/review/history | Review History |
| GET | /api/review/:id | Get Review |
| DELETE | /api/review/:id | Delete Review |

---

## Profile

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/profile | User Statistics |

---

# 🚀 Future Improvements

- Export reviews as PDF
- Code comparison view
- Team collaboration
- Review sharing
- More AI models
- Docker deployment
- CI/CD Pipeline

---

# 👩‍💻 Author

**Vadde Manju Bhvaya**

GitHub:
https://github.com/manjubhavya2210

---

# 📄 License

This project is licensed under the MIT License.