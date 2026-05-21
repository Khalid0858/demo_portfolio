# 🚀 Full Stack Developer Portfolio

A production-ready, full-stack developer portfolio built with **Next.js 15**, **Tailwind CSS**, **Framer Motion**, **Node.js/Express**, and **MongoDB**.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 **Design** | Custom design system · Dark/light mode · Syne + DM Sans fonts |
| 📱 **Responsive** | Mobile-first · 320 px → 1920 px |
| ⚡ **Performance** | Next.js App Router · Image optimisation · Code splitting |
| 🎞️ **Animations** | Framer Motion · Scroll-triggered reveals · Micro-interactions |
| 🔒 **Security** | Helmet · CORS · Rate limiting · Input validation |
| 🗄️ **Database** | MongoDB with Mongoose models + seed script |
| 📧 **Email** | Nodemailer (Gmail or SMTP) on contact form submit |
| 🍞 **Toast** | react-hot-toast notifications |
| 🔍 **SEO** | Next.js metadata API · OG tags · Twitter cards |

---

## 📁 Folder Structure

```
portfolio/
├── frontend/                   # Next.js 15 App
│   ├── app/
│   │   ├── layout.tsx          # Root layout · metadata · Toaster
│   │   ├── page.tsx            # Single-page assembler
│   │   └── globals.css         # Design tokens · utility classes
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      # Sticky nav · mobile drawer · active-section tracking
│   │   │   ├── Footer.tsx      # Links · socials · back-to-top
│   │   │   └── ThemeProvider.tsx # Dark/light context
│   │   └── sections/
│   │       ├── Hero.tsx        # Animated hero · CTA buttons · social links
│   │       ├── About.tsx       # Bio · stats grid · profile card
│   │       ├── Skills.tsx      # Animated progress bars · tech pills
│   │       ├── Projects.tsx    # Filter tabs · cards · detail modal
│   │       ├── Experience.tsx  # Alternating timeline
│   │       └── Contact.tsx     # Validated form → Express API
│   ├── public/                 # Static assets (favicon, cv.pdf, og-image.png)
│   ├── .env.example
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   └── package.json
│
└── backend/                    # Express API
    ├── models/
    │   ├── Contact.js          # name · email · message · status
    │   └── Project.js          # title · description · techStack · category …
    ├── routes/
    │   ├── contact.js          # POST /api/contact
    │   ├── projects.js         # GET/POST/PUT/DELETE /api/projects
    │   └── messages.js         # GET /api/messages (admin)
    ├── utils/
    │   ├── mailer.js           # Nodemailer (Gmail or SMTP)
    │   └── seed.js             # Seed 6 sample projects
    ├── server.js               # Entry point
    ├── .env.example
    └── package.json
```

---

## 🛠️ Local Setup

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com) free tier)
- Git

### 1 — Clone & install

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2 — Configure environment

**Backend** — copy and edit:
```bash
cd backend
cp .env.example .env
```

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
FRONTEND_URL=http://localhost:3000

# Optional email (Gmail App Password)
OWNER_EMAIL=your@email.com
GMAIL_USER=your@gmail.com
GMAIL_PASS=xxxx-xxxx-xxxx-xxxx
```

**Frontend** — copy and edit:
```bash
cd frontend
cp .env.example .env.local
```

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3 — Seed the database (optional)

```bash
cd backend
npm run seed          # inserts 6 sample projects
```

### 4 — Start dev servers

Open **two terminals**:

```bash
# Terminal 1 — Backend (port 5000)
cd backend && npm run dev

# Terminal 2 — Frontend (port 3000)
cd frontend && npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 🔌 API Reference

### Contact

| Method | Path | Body | Response |
|---|---|---|---|
| `POST` | `/api/contact` | `{ name, email, message }` | `{ success, message, id }` |

### Projects

| Method | Path | Notes |
|---|---|---|
| `GET` | `/api/projects` | Optional `?category=frontend` |
| `GET` | `/api/projects/:id` | Single project |
| `POST` | `/api/projects` | Create (add auth in production) |
| `PUT` | `/api/projects/:id` | Update |
| `DELETE` | `/api/projects/:id` | Delete |

### Messages (Admin)

| Method | Path | Notes |
|---|---|---|
| `GET` | `/api/messages` | Supports `?status=unread&page=1&limit=20` |
| `PATCH` | `/api/messages/:id/status` | `{ status: 'read' \| 'replied' }` |

### Health

```
GET /api/health
```

---

## 🚀 Deployment

### Frontend → Vercel (recommended)

1. Push `frontend/` to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Set **Root Directory** → `frontend`
4. Add environment variable:
   - `NEXT_PUBLIC_API_URL` = your deployed backend URL
5. Click **Deploy** ✅

### Backend → Railway (recommended free tier)

1. Push `backend/` to GitHub
2. Create a new project at [railway.app](https://railway.app)
3. Add a **MongoDB** plugin (or use Atlas and paste the URI)
4. Add environment variables from `.env.example`
5. Set **Start command**: `node server.js`
6. Deploy — Railway gives you a public URL like `https://your-app.railway.app`

### Backend → Render

1. New **Web Service** → connect your repo
2. Root directory: `backend`
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add env vars → Deploy

### Backend → Fly.io

```bash
cd backend
fly launch
fly secrets set MONGODB_URI="..." FRONTEND_URL="..."
fly deploy
```

---

## 🎨 Customisation

### Personal Info

| File | What to change |
|---|---|
| `frontend/app/layout.tsx` | Name, description, OG metadata |
| `components/sections/Hero.tsx` | Headline, subtitle, CTA links, social URLs |
| `components/sections/About.tsx` | Bio paragraphs, stats, location badge |
| `components/sections/Experience.tsx` | `TIMELINE` array |
| `components/sections/Skills.tsx` | `CATEGORIES` + `TECH_PILLS` arrays |
| `components/layout/Footer.tsx` | Social links, name |
| `frontend/public/cv.pdf` | Add your actual CV |
| `frontend/public/og-image.png` | Add 1200×630 OG image |

### Design Tokens (dark / light mode)

Edit the CSS variables at the top of `frontend/app/globals.css`:

```css
:root {
  --primary:   245 82% 60%;   /* HSL — change to any hue */
  --secondary: 278 80% 58%;
  --accent:    162 72% 40%;
  /* … */
}
```

### Adding Projects via API

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Project",
    "description": "Short description",
    "techStack": ["React", "Node.js"],
    "category": "fullstack",
    "liveUrl": "https://demo.com",
    "githubUrl": "https://github.com/...",
    "featured": true
  }'
```

---

## 🔧 Tech Stack

**Frontend**
- [Next.js 15](https://nextjs.org) (App Router)
- [Tailwind CSS 3](https://tailwindcss.com)
- [Framer Motion 11](https://framer.com/motion)
- [Lucide React](https://lucide.dev)
- [react-hot-toast](https://react-hot-toast.com)
- [Axios](https://axios-http.com)

**Backend**
- [Node.js](https://nodejs.org) + [Express 4](https://expressjs.com)
- [MongoDB](https://mongodb.com) + [Mongoose 8](https://mongoosejs.com)
- [Nodemailer](https://nodemailer.com)
- [express-validator](https://express-validator.github.io)
- [Helmet](https://helmetjs.github.io) + [express-rate-limit](https://github.com/express-rate-limit/express-rate-limit)

---

## 📄 License

MIT — free to use, modify, and distribute.

---

*Made with ❤️ — replace all instances of "Alex Morgan" with your own name and ship it!*
