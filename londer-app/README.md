# 🌐 Londer — Deploy Guide
**Your personal AI app that works on any phone, any country.**

---

## ✅ What you need
- A free account at [render.com](https://render.com)
- A free account at [github.com](https://github.com)
- Your Anthropic API key from [console.anthropic.com](https://console.anthropic.com)

---

## 🚀 Step-by-step (takes ~5 minutes)

### Step 1 — Upload to GitHub
1. Go to **github.com** → click **New repository**
2. Name it `londer-app` → click **Create repository**
3. Upload all these files (drag & drop works):
   - `server.js`
   - `package.json`
   - `public/index.html`

### Step 2 — Deploy on Render (free)
1. Go to **render.com** → Sign up / Log in
2. Click **New +** → **Web Service**
3. Connect your GitHub account → select `londer-app`
4. Fill in these settings:
   - **Name:** londer-app
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Add Environment Variable:**
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-your-key-here` ← paste your real key here
6. Click **Create Web Service**

### Step 3 — Share with your friend!
After ~2 minutes, Render gives you a URL like:
```
https://londer-app.onrender.com
```
Send this link to anyone — works on iPhone, Android, any browser, any country. **No app store needed.**

---

## 📱 Install as an app (optional)
On the phone, open the link in Chrome/Safari → tap **Share** → **Add to Home Screen**
It will look and feel like a real app icon!

---

## 💰 Cost
- Render free tier: **$0/month**
- Anthropic API: ~$0.01 per 10 questions (very cheap)

---

## 🔒 Security
Your API key lives only on the server — **never sent to the browser**.
Your friends can use the app without ever seeing your key.
