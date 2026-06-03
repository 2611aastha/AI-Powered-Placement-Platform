# Product Requirements Document (PRD)
## AI-Powered Placement Management Platform

### Version: 1.0 | Date: June 2026

---

## 1. Overview
A full-stack web platform to digitize and automate the campus placement process. Connects students, companies, and placement officers in a unified dashboard.

## 2. Problem Statement
Current placement processes rely on spreadsheets, emails, and manual coordination. This leads to missed opportunities, poor visibility, and inefficient matching between students and companies.

## 3. Goals
- Reduce manual work for placement officers by 70%
- Increase student placement rate by improving job visibility
- Give companies a faster, filtered applicant pipeline

## 4. Users
| User Type | Count (estimated) | Priority |
|---|---|---|
| Students | 500–5000 per institution | P0 |
| Companies | 50–200 per season | P0 |
| Admins | 2–10 | P0 |

## 5. Feature Requirements

### P0 — Must Have
- User auth (register/login/JWT)
- Student profile creation (CGPA, branch, skills, resume)
- Company job posting
- Student job application
- Application status tracking
- Admin dashboard with statistics

### P1 — Should Have
- AI job recommendations (skills-based matching)
- Email notifications on status change
- Resume upload (PDF)
- Advanced filters (CGPA, branch, type)
- Placement reports / exports

### P2 — Nice to Have
- Interview scheduling
- In-app messaging
- Alumni mentorship module
- Mobile app

## 6. Non-Functional Requirements
- Response time < 500ms for API calls
- Support 1000 concurrent users
- HTTPS in production
- Data stored securely (bcrypt + JWT)

## 7. Tech Stack
| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongosh) |
| Auth | JWT + bcryptjs |
| Deployment | GitHub + (Render / Railway) |

## 8. Success Metrics
- 80%+ of students have complete profiles
- Average time to apply < 2 minutes
- Admin can generate reports in < 30 seconds