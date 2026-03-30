# WorkNest AI 🏗️

A full-stack freelance platform for construction workers, powered by AI.

## 🚀 Features

- **Authentication** — Supabase Auth with Google OAuth
- **Worker Profiles & Portfolios** — Showcase skills and past work
- **Job Bidding System** — Real-time job postings and bidding
- **Escrow Payments** — Secure payment system via Stripe
- **AI Project Estimator** — OpenAI-powered cost estimation
- **AR Material Preview** — Augmented reality material visualization
- **File Uploads** — Cloudinary integration for images/videos

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, TailwindCSS |
| Backend | Node.js, Express 5 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Payments | Stripe |
| Storage | Cloudinary |
| AI | OpenAI API |

## 📁 Project Structure

```
worknest-ai/
├── client/          # React + Vite frontend
├── server/          # Node.js + Express backend
└── ai_service/      # AI microservice
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Cloudinary account
- Stripe account

### 1. Clone the repository
```bash
git clone https://github.com/Mandar2004/worknest_AI_Project.git
cd worknest_AI_Project
```

### 2. Setup Client
```bash
cd client
cp .env.example .env
# Fill in your environment variables
npm install
npm run dev
```

### 3. Setup Server
```bash
cd server
cp .env.example .env
# Fill in your environment variables
npm install
npm run dev
```

## 🌍 Environment Variables

### Client (`client/.env`)
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Server (`server/.env`)
```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=your_stripe_key
OPENAI_API_KEY=your_openai_key
```

## 🚀 Deployment

- **Frontend**: Deployed on [Vercel](https://vercel.com)
- **Backend**: Deployed on [Render](https://render.com)

## 📄 License

MIT
