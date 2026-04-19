# Sigma Outbound Composer

Chet Morgis — Sigma Computing outbound email tool.

## Deploy to Vercel (5 minutes)

### Step 1 — Push to GitHub
Upload all these files to a new GitHub repo (any name).

### Step 2 — Connect to Vercel
1. Go to vercel.com → New Project
2. Import your GitHub repo
3. Framework: Next.js (auto-detected)
4. Click Deploy — it will fail on first deploy, that's fine

### Step 3 — Add your API key
1. In Vercel → your project → Settings → Environment Variables
2. Add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from console.anthropic.com
3. Click Save

### Step 4 — Redeploy
Vercel → Deployments → Redeploy. Your app is live.

## Local development
```
npm install
ANTHROPIC_API_KEY=your-key-here npm run dev
```
Open http://localhost:3000
