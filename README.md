# AI Code Review Assistant 🚀

A production-ready, full-stack AI-powered web application that analyzes source code across 11 programming languages using **OpenRouter AI (Google Gemini 2.5 Flash)** to provide automated 11-point principal code reviews, bug detection, security vector analysis, Big-O time and space complexity evaluation, code smells, best practices, and refactored code suggestions.

Built with **React, Vite, Tailwind CSS, Monaco Editor, Express.js, SQLite, Prisma ORM, JWT Authentication, and OpenRouter AI**.

---

## ✨ Features

- 🔐 **Secure JWT Authentication**: User registration, login, logout, password reset, bcryptjs hashing, persistent session handling, protected routes, and rate-limiting.
- 💻 **Monaco Code Editor**: Full-featured code editor with syntax highlighting for 11 programming languages, format code, clear editor, theme switching, and code copy.
- 🤖 **11-Point Principal AI Code Review**:
  1. Executive Summary
  2. Overall Score (/10)
  3. Bug Detection
  4. Performance Analysis
  5. Security Analysis
  6. Code Quality & Code Smells
  7. Best Practices
  8. Time Complexity Analysis ($O(N)$)
  9. Space Complexity Analysis ($O(1)$)
  10. Refactored Code Snippets
  11. Final Verdict
- 📊 **Dashboard & Metrics**: Live dashboard analytics tracking total reviews, average review scores, recent code reviews table, and language breakdown.
- 📜 **Review History**: Full history management supporting text search, language filtering, date/score sorting, review detail modal viewer, and deletion.
- 👤 **User Profile & Settings**: Custom profile settings, account security management, and theme preferences.
- 🌙 **Dark & Light Theme**: Seamless dark/light mode toggle with persistent user preference state.
- 🛡️ **Enterprise Backend Security**: Express security headers via Helmet, CORS policies, rate limiting, and centralized error handling.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18, Vite
- **Styling**: Tailwind CSS, CSS Variables
- **Editor**: Monaco Editor (`@monaco-editor/react`)
- **Routing**: React Router DOM (v6)
- **Markdown Rendering**: `react-markdown`, `remark-gfm`
- **Animations**: Framer Motion
- **Icons & UI**: Lucide React, React Hot Toast
- **HTTP Client**: Axios with request/response interceptors

### Backend
- **Runtime**: Node.js, Express.js
- **Database**: SQLite (via Prisma ORM)
- **Authentication**: JSON Web Tokens (JWT), `bcryptjs`
- **AI Integration**: OpenRouter API (`openai` SDK targeting `google/gemini-2.5-flash`)
- **Utilities**: `helmet`, `cors`, `morgan`, `express-rate-limit`, `express-validator`, `dotenv`

---

## 📁 Project Structure

```
AI-Code-Review-Assistant/
├── backend/
│   ├── config/
│   │   └── prisma.js             # Prisma client database instance
│   ├── controllers/
│   │   ├── authController.js     # User registration, login, password reset
│   │   ├── reviewController.js   # Create, fetch history, get single, delete review
│   │   └── profileController.js  # Profile statistics calculations
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication middleware
│   │   ├── rateLimiter.js        # Express rate limiting rules
│   │   └── errorHandler.js       # Centralized error handling
│   ├── prisma/
│   │   ├── schema.prisma         # Prisma database schema definition
│   │   └── dev.db                # SQLite local database file
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication endpoints
│   │   ├── reviewRoutes.js       # Code review endpoints
│   │   └── profileRoutes.js      # Profile endpoints
│   ├── services/
│   │   └── aiService.js          # OpenRouter AI integration engine
│   ├── validators/
│   │   ├── authValidator.js      # Form validation schemas
│   │   └── reviewValidator.js    # Review request validation schemas
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Express server entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/           # Reusable UI components (Editor, Modal, Navbar, Sidebar)
│   │   ├── context/              # Auth & Theme context providers
│   │   ├── layouts/              # Dashboard & Public page layouts
│   │   ├── pages/                # Dashboard, History, Review, Profile, Settings
│   │   ├── services/             # Axios API integration services
│   │   ├── styles/               # Tailwind CSS & global styles
│   │   ├── utils/                # Helper functions & language constants
│   │   ├── App.jsx               # React application routes
│   │   └── main.jsx              # React DOM entry point
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Supported Languages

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

## ⚡ Local Setup & Installation

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### 1. Clone the Repository
```bash
git clone https://github.com/manjubhavya2210/AI-Code-Review-Assistant.git
cd AI-Code-Review-Assistant
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5000
NODE_ENV=development

DATABASE_URL="file:./dev.db"

JWT_SECRET=super_secret_jwt_key_ai_code_review_2026
JWT_EXPIRE=30d

CLIENT_URL=http://localhost:5173

OPENROUTER_API_KEY=sk-or-v1-your_openrouter_api_key_here
OPENROUTER_MODEL=google/gemini-2.5-flash
```

Initialize Prisma database:
```bash
npx prisma db push
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🌐 API Endpoints Summary

### Authentication (`/api/auth`)
- `POST /api/auth/register`: Create a new user account
- `POST /api/auth/login`: Authenticate user & return JWT token
- `POST /api/auth/forgot-password`: Request password reset token
- `POST /api/auth/reset-password`: Reset password with token
- `GET /api/auth/profile`: Get logged-in user profile [Protected]

### Code Review (`/api/review`)
- `POST /api/review`: Submit source code & receive AI Markdown review [Protected]
- `GET /api/review/history`: Search, filter, sort, & paginate reviews [Protected]
- `GET /api/review/:id`: Fetch single review record details [Protected]
- `DELETE /api/review/:id`: Delete review record [Protected]

### User Profile (`/api/profile`)
- `GET /api/profile`: Calculate user stats (total reviews, reviews this month, avg score) [Protected]

---

## 📜 License

Distributed under the MIT License.