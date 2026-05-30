# 🤖 AI Resume Generator

A beautiful, AI-powered ATS Resume Generator built with vanilla HTML, CSS, and JavaScript.
Uses the **Anthropic Claude API** to generate professional, ATS-optimized resumes.

---

## 📁 Project Structure

```
resume-generator/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← Styles
├── js/
│   └── app.js          ← App logic + API calls
└── README.md
```

---

## 🚀 Setup & Usage

### Step 1 — Add Your API Key

Open `js/app.js` and replace the placeholder on line 10:

```js
const API_KEY = 'YOUR_ANTHROPIC_API_KEY'; // ← Replace this
```

Get your API key from: https://console.anthropic.com/

### Step 2 — Open in Browser

Just open `index.html` directly in any modern browser — no build step needed.

```
open index.html
```

Or use a simple local server:
```
npx serve .
```

---

## ✨ Features

- **6-Step Guided Form** — Personal Info, Education, Skills, Projects, Experience, Certifications
- **AI-Powered Generation** — Claude Sonnet generates ATS-optimized content
- **ATS Score (0–100)** — Animated score ring with rating badge
- **Improvement Suggestions** — Actionable tips to boost your score
- **Copy & Download** — Copy to clipboard or download as .txt
- **Dynamic Sections** — Add multiple education entries, projects, and jobs
- **Responsive Design** — Works on desktop and mobile

---

## 🔧 Customization

- Change the model in `js/app.js` → `model: 'claude-sonnet-4-20250514'`
- Adjust `max_tokens` to allow longer resumes (up to 4096)
- Edit `css/style.css` to change colors (CSS variables at top of file)

---

## ⚠️ Important Notes

- **API Key Security**: Never expose your API key in a public repository.
  For production, use a backend proxy to make API calls server-side.
- The app calls the Anthropic API directly from the browser (fine for local/personal use).

---

## 📄 License

MIT — free to use and modify.
