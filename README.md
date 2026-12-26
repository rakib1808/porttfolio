# Rakib Hasan | Frontend Developer Portfolio

A modern, fully responsive personal portfolio website with a red theme, dark/light mode, smooth scroll animations and a working contact form.

🔗 **Live Demo:** [https://rakibhasan/porttfolio](https://rakib1808.github.io/porttfolio/)

![Portfolio Preview](./screenshots/home.JPG)

## 📸 Screenshots

| Home | About |
|---|---|
| ![Home](./screenshots/home.png) | ![About](./screenshots/about.png) |

| Skills | Contact |
|---|---|
| ![Skills](./screenshots/skills.png) | ![Contact](./screenshots/contact.png) |

### 📱 Mobile
<img src="./screenshots/mobile.png" width="250" alt="Mobile view" />

---

## 📌 Sections

1. **Home**: introduction, social links, Hire Me and Download CV buttons
2. **About**: who I am and what I do
3. **Skills**: animated circular progress for each technology
4. **Certificates**: courses and trainings with links
5. **Contact**: validated form that delivers messages to my inbox
6. **Footer**: name, social links and credits

---

## ✨ Features

- **Dark / Light mode** toggle with smooth color transitions
- **Floating neumorphic navbar** with an animated active pill
- **Scroll spy**: the navbar highlights the section you are currently viewing
- **Fully responsive** design for mobile, tablet and desktop
- **Scroll animations** on every section (AOS)
- **Animated skill circles** that count up from 0% when you scroll down to them
- **Certificates section** with links to each certificate
- **Contact form** with:
  - Real-time validation (name and email)
  - Spam protection (hidden honeypot field)
  - Messages delivered straight to my email inbox
  - Success popup card (auto-closes, `Esc` and outside-click to dismiss)
- **Custom animated buttons**: a filled background that wipes away on hover, followed by a letter-by-letter wave effect
- **Downloadable CV** from the hero section
- **Social links** (GitHub, LinkedIn, Instagram, TikTok, YouTube)

---

## 🛠️ Tech Stack

### Languages
- JavaScript (ES6+)
- JSX
- HTML5
- CSS3

### Frameworks & Libraries
| Tool | Purpose |
|---|---|
| [React](https://react.dev) | UI library |
| [Vite](https://vitejs.dev) | Build tool and dev server |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Navbar pill and popup animations |
| [AOS](https://michalsnik.github.io/aos/) | Animate On Scroll |
| [Lucide React](https://lucide.dev) | Icons |
| [React Icons](https://react-icons.github.io/react-icons/) | Social and navbar icons |

### Services
| Service | Purpose |
|---|---|
| [Web3Forms](https://web3forms.com) | Sends contact form messages to my email |
| GitHub Pages | Hosting and deployment |

### Dev Tools
- VS Code
- Git & GitHub
- Tailwind CSS IntelliSense

---

## 🎬 Animations & Motion

- Fade-up, fade-left and fade-right section reveals (AOS)
- Sliding neumorphic active tab with a spring effect (Framer Motion `layoutId`)
- Circular progress bars with a count-up effect (`requestAnimationFrame`)
- Scroll-direction aware animation: skills load when scrolling down, and show instantly when scrolling back up
- Button hover: fill wipe, then alternating top/bottom letter wave
- Popup with scale and fade in/out (`AnimatePresence`)
- Glow effects and hover transitions

---

## 📂 Project Structure

```
PortfolioWebsite/
├── public/
├── src/
│   ├── assets/            # images and resume.pdf
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── FillButton.jsx # reusable animated button
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                   # not committed
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/rakib1808/porttfolio.git
cd porttfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the project root:
```
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```
Get a free access key at [web3forms.com](https://web3forms.com).

### 4. Run the development server
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
npm run preview
```

---

## 🌐 Deployment (GitHub Pages)

The site is hosted on GitHub Pages under the `/porttfolio/` path, so `vite.config.js` needs the matching base:

```js
export default defineConfig({
  base: '/porttfolio/',
  // ...plugins
})
```

Then build and publish the `dist` folder (for example with GitHub Actions). GitHub Pages is static hosting, so the `VITE_WEB3FORMS_KEY` value is read **at build time**. If you build with GitHub Actions, add it as a repository secret and pass it to the build step.

---

## 🔮 Upcoming

- [ ] Projects section
- [ ] Blog section

---

## 📬 Contact

- **Email:** [rakibhasan1808@gmail.com](mailto:rakibhasan1808@gmail.com)
- **GitHub:** [@rakib1808](https://github.com/rakib1808)

---

⭐ If you like this project, feel free to give it a star!
