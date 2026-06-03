# 🎓 PlaceAI — AI-Powered Placement Management Platform

A full-stack web application to streamline campus placement processes for students, companies, and placement administrators.

## 🚀 Features
- **Student Portal**: Profile, job browsing, one-click application, status tracking
- **Company Portal**: Post jobs, manage applicants, update statuses  
- **Admin Dashboard**: Real-time stats, manage all users, view all applications
- **Secure Auth**: JWT-based authentication with bcrypt password hashing
- **Responsive UI**: Clean, modern interface works on all devices

## 🛠 Tech Stack
| Layer | Tech |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongosh |
| Auth | JWT + bcryptjs |

## 📁 Project Structure

placement-platform/
├── public/           # Frontend (HTML, CSS, JS)
├── routes/           # API route handlers
├── models/           # MongoDB Mongoose schemas
├── middleware/       # Auth middleware
├── docs/             # Documentation (PRD, User Stories, etc.)
├── server.js         # Main server entry point
├── .env.example      # Environment variable template
└── README.md

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB running locally (`mongod`)

### Steps
```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/placement-platform.git
cd placement-platform

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# 4. Start MongoDB (if not running)
mongosh

# 5. Start the server
npm run dev

# 6. Open in browser
# http://localhost:5000
```

## 📖 Documentation
- [Stakeholder Analysis](docs/stakeholder-analysis.md)
- [User Stories](docs/user-stories.md)
- [PRD](docs/PRD.md)
- [Feature Prioritization](docs/feature-prioritization.md)

## 🔗 API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/jobs | Get all open jobs |
| POST | /api/jobs | Post a job (company) |
| POST | /api/applications | Apply to a job |
| GET | /api/applications/my | My applications |
| GET | /api/admin/stats | Admin statistics |
| GET | /api/students | All students (admin) |

## 👤 Test Accounts
Register accounts with these roles to test all portals:
- Role: `student` — browse jobs, apply, track status
- Role: `company` — post jobs, manage applicants
- Role: `admin` — full platform overview

## 📄 License
MIT

AUTHOR:
Aastha Deep
