# Utsav Singh — Flutter Developer Portfolio

Personal developer portfolio website showcasing cross-platform Flutter applications, Python projects, live video demos, and downloadable resume.

**Live Site:** [https://utsavsingh1920.github.io](https://utsavsingh1920.github.io)

---

## ✨ Responsive Design & Highlights

- **Adaptive Hero Layout:**
  - **Desktop / Laptop:** Introduction and actions on the left, larger portrait composition on the right.
  - **Mobile:** Compact circular portrait beside the two-line name, keeping the first screen clean and scannable.
- **Featured Projects & Video Demos:**
  - **Pinwron** (Visual Discovery & Moodboard Flutter App) — [Watch Demo](assets/videos/pinwron-demo.mp4)
  - **AI Resume Analyzer** (Python / Streamlit / SQLite) — [Watch Demo](assets/videos/ai-resume-analyzer-demo.mp4)
  - **SONEXA** (Music Streaming Flutter App) — [Watch Demo](assets/videos/sonexa-demo.mp4)
  - **Freegi** (Grocery Shopping Flutter App) — [Watch Demo](assets/videos/freegi-demo.mp4)
  - **Dhanviq** (Personal Finance Tracking Flutter App) — [Watch Demo](assets/videos/dhanviq-demo.mp4)
- **Built-in Assets:** Includes project preview thumbnails, interactive video demos, navigation, and downloadable resume (`utsav_resume.pdf`).

---

## 🛠️ Run Locally

```bash
npm install
npm run dev
```

## 📦 Production Build & Preview

```bash
npm run build
npm run preview
```

The production website is generated inside the `dist/` folder.

---

## 🚀 Publish to GitHub Pages

1. Keep the project files in the root of `utsavsingh1920.github.io`.
2. Commit and push changes to the `main` branch:
   ```bash
   git add .
   git commit -m "Update portfolio README with all project demo videos"
   git push origin main
   ```
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions** as the source.
5. Wait for **Deploy portfolio to GitHub Pages** (`.github/workflows/deploy.yml`) to finish in the **Actions** tab.
6. Your live site will update at `https://utsavsingh1920.github.io`.