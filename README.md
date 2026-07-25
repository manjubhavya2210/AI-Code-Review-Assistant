# AI Code Review Assistant 🚀

A production-ready, commercial-grade SaaS web application built with **React, Vite, Tailwind CSS, Monaco Editor, Express.js, MongoDB Atlas**, and an **OpenAI-compatible LLM engine**. 

Users can paste source code across 11 programming languages, receive instant principal-level automated code audits (analyzing bugs, security vectors, logic, Big-O time & space complexity, code smells, best practices, and refactored code snippets), save review history, track profile metrics, and toggle themes.

---

## 🌟 Key Features

* 🔐 **Secure JWT Authentication**: Register, login, persistent session handling, password hashing via `bcryptjs`, protected routes, and rate-limiting.
* 💻 **Monaco Editor Integration**: Full-featured code editor supporting JavaScript, TypeScript, Python, Java, C, C++, Go, Rust, HTML, CSS, and JSON with Copy, Paste, Clear, Format, Full-screen, and Theme features.
* 🤖 **11-Point Principal AI Code Review**:
  1. Executive Summary
  2. Bug Detection
  3. Logic Explanation
  4. Code Smells
  5. Security Vulnerabilities
  6. Performance Improvements
  7. Best Practices
  8. Time Complexity ($O(N)$)
  9. Space Complexity ($O(1)$)
  10. Production Refactored Code Snippet
  11. Final Rating (/10)
* 📊 **Review History & Search**: Search by text, filter by language, sort by date/score, paginate, delete, and view reviews in responsive modals.
* 👤 **Profile & Statistics**: Live dashboard metrics displaying total reviews, monthly review count, average score, and member join date.
* 🌓 **Dark & Light Theme**: Built-in dark/light mode toggle with persistent user preference.
* 🛡️ **Production Security**: Helmet headers, CORS policies, Express rate limiting, Express input validation, and centralized error handling.
* ⚡ **Offline Mock AI Fallback**: Automatic mock review fallback when no `OPENAI_API_KEY` is provided, enabling instant out-of-the-box local testing.

---

## 🛠️ Tech Stack

### Frontend
* **Core**: React 18, Vite, JavaScript
* **Styling**: Tailwind CSS, Custom Glassmorphism, CSS Variables
* **Navigation**: React Router DOM (v6)
* **Code Editor**: Monaco Editor (`@monaco-editor/react`)
* **Markdown & Code Display**: `react-markdown`, `remark-gfm`
* **Animations**: Framer Motion
* **Form Validation**: React Hook Form
* **Icons**: Lucide React
* **Notifications**: React Hot Toast
* **HTTP Client**: Axios with request/response interceptors

### Backend
* **Runtime**: Node.js, Express.js
* **Database**: MongoDB Atlas / Mongoose
* **Auth**: JSON Web Tokens (JWT), `bcryptjs`
* **Security & Utilities**: `helmet`, `cors`, `morgan`, `express-rate-limit`, `express-validator`, `dotenv`
* **AI Integration**: OpenAI Node SDK (`openai`)

---

## 📁 Folder Structure

```
ai-code-review-assistant/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB Atlas Mongoose connection
│   ├── controllers/
│   │   ├── authController.js     # User registration, login, profile fetch
│   │   ├── reviewController.js   # Create, get history, get single, delete review
│   │   └── profileController.js  # Profile analytics calculations
│   ├── middleware/
│   │   ├── auth.js               # JWT Bearer protection middleware
│   │   ├── rateLimiter.js        # API & Auth rate limiting
│   │   └── errorHandler.js       # Central error handling middleware
│   ├── models/
│   │   ├── User.js               # User Mongoose model
│   │   └── Review.js             # Review Mongoose model
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── reviewRoutes.js       # Review endpoints
│   │   └── profileRoutes.js      # Profile endpoints
│   ├── services/
│   │   └── aiService.js          # OpenAI API integration + mock engine
│   ├── validators/
│   │   ├── authValidator.js      # Register & login validation
│   │   └── reviewValidator.js    # Review request validation
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Express server entrypoint
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── CodeEditor.jsx            # Monaco editor component
    │   │   ├── ConfirmDialog.jsx         # Accessible confirmation modal
    │   │   ├── Modal.jsx                 # Reusable modal container
    │   │   ├── Navbar.jsx                # Top navbar with user info & theme
    │   │   ├── ProtectedRoute.jsx        # JWT route guard
    │   │   ├── ReviewMarkdownViewer.jsx  # Markdown viewer with badges
    │   │   ├── Sidebar.jsx               # Collapsible navigation menu
    │   │   ├── SkeletonLoader.jsx        # Skeleton loader UI
    │   │   └── StatCard.jsx              # Animated statistic card
    │   ├── context/
    │   │   ├── AuthContext.jsx           # User auth & token state
    │   │   └── ThemeContext.jsx          # Dark / light mode state
    │   ├── layouts/
    │   │   ├── DashboardLayout.jsx       # Protected application layout
    │   │   └── PublicLayout.jsx          # Landing page layout with navbar
    │   ├── pages/
    │   │   ├── DashboardPage.jsx         # Overview dashboard
    │   │   ├── LandingPage.jsx           # SaaS landing page
    │   │   ├── LoginPage.jsx             # User login page
    │   │   ├── NewReviewPage.jsx         # Monaco editor review page
    │   │   ├── NotFoundPage.jsx          # 404 page
    │   │   ├── ProfilePage.jsx           # Profile & analytics page
    │   │   ├── RegisterPage.jsx          # User registration page
    │   │   ├── ReviewHistoryPage.jsx     # Review history table & filters
    │   │   └── SettingsPage.jsx          # Theme & account settings
    │   ├── services/
    │   │   ├── api.js                    # Axios instance with interceptors
    │   │   ├── profileService.js         # Profile API calls
    │   │   └── reviewService.js          # Review API calls
    │   ├── styles/
    │   │   └── globals.css               # Global CSS & Tailwind imports
    │   ├── utils/
    │   │   ├── constants.js              # Supported languages & snippets
    │   │   └── helpers.js                # Date, score, string formatting
    │   ├── App.jsx                       # Router definition
    │   └── main.jsx                      # React entrypoint
    ├── index.html
    ├── tailwind.config.js
    └── vite.config.js
```

---

## ⚡ Quick Start / Local Installation

### Prerequisites
* **Node.js**: `v18.0.0` or higher
* **MongoDB**: Local MongoDB server or MongoDB Atlas URI string

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ai_code_review_db
JWT_SECRET=super_secret_jwt_key_ai_code_review_2026
JWT_EXPIRE=30d
OPENAI_API_KEY=your_openai_api_key_optional
OPENAI_MODEL=gpt-4o-mini
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup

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
* `POST /api/auth/register`: Create a new user account
* `POST /api/auth/login`: Authenticate user & return JWT token
* `GET /api/auth/profile`: Get current logged-in user profile [Protected]

### Code Review (`/api/review`)
* `POST /api/review`: Submit source code & receive AI Markdown review [Protected]
* `GET /api/review/history`: Search, filter, sort, & paginate reviews [Protected]
* `GET /api/review/:id`: Get single review record details [Protected]
* `DELETE /api/review/:id`: Delete review record [Protected]

### User Profile (`/api/profile`)
* `GET /api/profile`: Calculate user stats (total reviews, reviews this month, avg score) [Protected]

---

## 🚀 Deployment Guide

### Database: MongoDB Atlas
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user and whitelist IP address `0.0.0.0/0` (or Render outbound IPs).
3. Copy the MongoDB Connection String URI into your production `.env` (`MONGO_URI`).

### Backend: Render
1. Create a **Web Service** on [Render](https://render.com).
2. Connect your repository and set the root directory to `backend`.
3. Set Build Command to `npm install` and Start Command to `npm start`.
4. Add environment variables (`MONGO_URI`, `JWT_SECRET`, `OPENAI_API_KEY`, `CLIENT_URL`).

### Frontend: Vercel
1. Import your project into [Vercel](https://vercel.com).
2. Set Root Directory to `frontend`.
3. Set Framework Preset to **Vite**.
4. Add environment variable `VITE_API_URL` pointing to your Render backend URL (e.g. `https://your-api.onrender.com/api`).
5. Deploy!

---

## 🔮 Future Improvements

* 🤝 **Team Workspace Collaboration**: Share code reviews with team members.
* 📦 **GitHub PR Integration**: Automatically post AI reviews on Pull Requests via GitHub Actions.
* ⚡ **Streaming AI Responses**: Real-time server-sent events (SSE) for streaming markdown output.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for details.
