# Service Request / Maintenance Ticket System (Groq AI + JWT + RBAC) ✅

Final-year BTech full-stack mini project.

✅ Frontend: React (Vite) + TailwindCSS (Glassmorphism / Liquid Glass UI)  
✅ Backend: Node.js + Express.js  
✅ MongoDB Atlas (free tier)  
✅ AI: Groq API → Suggest ticket priority + solutions  
✅ Security: JWT, bcrypt, RBAC, validation, sanitization, Helmet, rate limit, optional CSRF  

---

## Folder Structure
```
maintenance-ticket-groq-rbac/
  frontend/
  backend/
  README.md
```

---

# Features

## User
- Raise service request ticket (AC/WiFi/Plumbing...)
- Track status (open/closed)
- View AI suggested priority + solutions

## Technician/Admin
- View all tickets
- Update technician notes
- Close tickets
- Delete tickets
- AI suggest button to regenerate priority & solutions

## Advanced
- Search/filter tickets by status/type/priority
- Analytics: open/closed/high-priority count
- Optional email notifications (Resend)

---

# 1) Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm start
```

Backend: `http://localhost:5000`

Fill `.env`:
- `MONGODB_URI`
- `JWT_SECRET`
- `GROQ_API_KEY`

---

# 2) Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`

---

# 3) RBAC - Create Technician/Admin
All signups are created as `role=user`.

To create technician:
1. Signup once from UI
2. MongoDB Atlas → Collections → `users`
3. Change:
```json
"role": "technician"
```

Admin role also supported: `"role": "admin"`

---

# 4) Groq AI Setup
Get API key from console.groq.com

Backend `.env`:
```
GROQ_API_KEY=...
GROQ_MODEL=llama-3.1-8b-instant
```

---

# Optional Email (Resend)
Add to backend `.env`:
```
RESEND_API_KEY=...
ADMIN_EMAIL=delivered@resend.dev
```

---

# Deployment (Free Tier)

## Backend → Render
- Root: `backend`
- Build: `npm install`
- Start: `npm start`
- Add env vars

## Frontend → Vercel
- Root: `frontend`
- Add env:
```
VITE_API_BASE_URL=https://<render-backend-url>
```

---

# Security Notes (Viva)
- bcrypt password hashing
- JWT auth + expiry
- logout invalidation using blacklist (MongoDB TTL)
- helmet headers
- rate limiting
- validation + sanitization
- optional CSRF (`ENABLE_CSRF=1`)
- HTTPS ready

---

## Author
Final Year BTech Mini Project - Maintenance Ticket System
