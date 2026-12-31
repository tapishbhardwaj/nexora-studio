# NEXORA Studio

### Digital experiences. Crafted with intention.

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20NEXORA-FF5500?style=for-the-badge)](https://tapishbhardwaj.github.io/nexora-studio/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/tapishbhardwaj/nexora-studio)

**NEXORA Studio** is a modern digital creative agency website concept built to showcase creative design, interactive experiences, and modern web development.

The project combines a dark editorial aesthetic with smooth animations, responsive layouts, interactive portfolio showcases, and a functional contact form.

🔗 **Live Demo:** https://tapishbhardwaj.github.io/nexora-studio/

---

## ✨ Features

- **Modern Editorial Design** — Minimal dark interface with bold typography and an electric orange accent.
- **Responsive Layout** — Optimized for desktop, tablet, and mobile devices.
- **Interactive Navigation** — Sticky navbar, active section indicators, and mobile navigation menu.
- **Animated Hero Section** — Motion effects and engaging typography animations.
- **Portfolio Showcase** — Interactive project gallery with category filters.
- **Project Case Studies** — Detailed project drawers with navigation between projects.
- **Services Section** — Interactive service accordions with deliverables and timelines.
- **About Section** — Studio introduction and creative process.
- **Contact Form** — EmailJS integration with form validation and email fallback.
- **Accessibility** — Keyboard navigation, focus management, and reduced-motion support.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS v4 | Styling |
| Motion | Animations and interactions |
| Lucide React | Icons |
| EmailJS | Contact form email integration |
| GitHub Pages | Website hosting |
| GitHub Actions | Automated deployment |

---

## 📂 Project Structure

```text
nexora-studio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/tapishbhardwaj/nexora-studio.git
```

### 2. Navigate to the project folder

```bash
cd nexora-studio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and add your EmailJS configuration:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_CONTACT_RECIPIENT_EMAIL=your_email
```

Replace the placeholder values with your own EmailJS details.

**Important:** Never commit your actual `.env.local` file or any private credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 6. Build for production

```bash
npm run build
```

### 7. Run lint checks

```bash
npm run lint
```

---

## 🌐 Deployment

This project is deployed using **GitHub Pages** and **GitHub Actions**.

Every push to the `main` branch automatically triggers the deployment workflow.

Live website:

**https://tapishbhardwaj.github.io/nexora-studio/**

---

## 📧 Contact

**Developer:** Tapish Bhardwaj

- GitHub: [@tapishbhardwaj](https://github.com/tapishbhardwaj)
- Email: [thedongamer91@gmail.com](mailto:thedongamer91@gmail.com)

---

## 📝 Project Note

NEXORA Studio is a fictional creative agency concept developed as a web development portfolio project. The showcased brands and projects are illustrative concepts created for design and development demonstration.

---

**Built with creativity and code by Tapish Bhardwaj.**
