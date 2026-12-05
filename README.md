# Sahana MS | AI Engineer Portfolio

<div align="center">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/GIT-E44C30?style=for-the-badge&logo=git&logoColor=white" alt="Git" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />

  <h3>An immersive 3D web experience</h3>
</div>

## 🤖 Introduction

Welcome to my **3D developer portfolio**. I'm a Senior Software AI Engineer at ITC Infotech, building AI-powered applications and scalable full-stack products with React, Next.js, NestJS, LangChain and OpenAI.

This site presents my experience, skills and projects in an interactive 3D environment built with **React** and **Three.js**, with a dark, glowing "cyber-tech" look.

> **Note**: This project is an enhancement and modification of the original [3D Developer Portfolio](https://github.com/adrianhajdin/project_3D_developer_portfolio) by [Adrian Hajdin](https://github.com/adrianhajdin).

**Connect with me:** [LinkedIn](https://linkedin.com/in/sahana-ms-849079217) · [GitHub](https://github.com/sahanams2702)

## ⚡ Features

### 🌌 Immersive 3D elements
- **Interactive hero**: a 3D desktop model that visitors can rotate and explore.
- **3D stars background**: a particle system that simulates depth and movement.
- **3D Earth** beside the contact form.
- **Realistic lighting and shadows** powered by React Three Fiber.

### 🎨 Typography system
A multi-font setup creates a clear visual hierarchy:
- **Orbitron**: tech keywords such as React or Node.js.
- **Oswald**: section headings.
- **Space Mono**: dates, skills and tags.
- **Playfair Display**: italic subtext.
- **Sacramento**: the handwritten signature.

### ✨ Sections and interactive components
- **About**: an overview of my work and AI interests, plus service cards that tilt on hover.
- **Experience timeline**: a vertical timeline with a pulsing "Current" badge for my present role.
- **Tech**: skill cards grouped by level (Expert, Advanced, Intermediate).
- **Projects**: tilt-enabled cards with tags and optional GitHub links. Projects without a public repo show no link button.
- **Contact form**: a working email form that sends mail through EmailJS.
- **Call-to-action buttons**: "View My Work" and "Download Resume".
- **Scroll-to-top button** and an animated greeting.

## 🛠️ Tech Stack

- **Core**: [React 18](https://reactjs.org/), [Vite](https://vitejs.dev/)
- **3D and graphics**:
  - [Three.js](https://threejs.org/)
  - [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)
  - [@react-three/drei](https://github.com/pmndrs/drei)
  - [Maath](https://github.com/pmndrs/maath)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Utilities**:
  - [EmailJS](https://www.emailjs.com/) for the contact form
  - [React Vertical Timeline](https://github.com/stephane-monnot/react-vertical-timeline)
  - [React Parallax Tilt](https://github.com/mkosir/react-parallax-tilt)
  - [React Icons](https://react-icons.github.io/react-icons/)

## 📥 Installation

This project requires **Node.js** (v16 or higher).

1. **Clone the repository**
   ```bash
   git clone https://github.com/sahanams2702/your-repo-name.git
   cd your-repo-name
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   <details>
   <summary>Main modules installed</summary>

   **Dependencies**
   - `react`, `react-dom`: core UI library.
   - `three`, `@react-three/fiber`, `@react-three/drei`: 3D rendering.
   - `framer-motion`: animations.
   - `maath`: math helpers for 3D.
   - `react-vertical-timeline-component`: experience timeline.
   - `react-parallax-tilt`: interactive card tilt.
   - `react-icons`: icon pack.
   - `@emailjs/browser`: contact form.

   **Dev dependencies**
   - `vite`, `@vitejs/plugin-react`: build tool and dev server.
   - `tailwindcss`, `postcss`, `autoprefixer`: styling.

   </details>

3. **Set up environment variables**

   Create a `.env` file in the root folder (next to `package.json`) for the contact form:
   ```env
   VITE_APP_EMAILJS_SERVICE_ID=your_service_id
   VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
   ```
   *You can get these values by signing up at [EmailJS](https://www.emailjs.com/). Restart the dev server after creating the file. Never commit `.env` to GitHub.*

4. **Add your resume**

   Copy your resume PDF into the `public` folder and name it `resume.pdf`, so the "Download Resume" button works.

5. **Run the development server**
   ```bash
   npm run dev
   ```
   The site opens at `http://localhost:5173`.

## 📂 Project Structure

```
portfolio/
├── public/                 # Static assets (favicon, 3D models, resume.pdf)
│   └── desktop_pc/         # GLTF 3D model and textures
├── src/
│   ├── assets/             # Images and icons
│   │   ├── company/        # Company logos
│   │   ├── projects/       # Project illustrations (SVG)
│   │   ├── tech/           # Tech stack icons
│   │   └── ...             # Profile photo and other images
│   ├── components/         # React UI components
│   │   ├── canvas/         # 3D scenes
│   │   │   ├── Ball.jsx
│   │   │   ├── Computers.jsx   # Hero 3D desktop scene
│   │   │   ├── Earth.jsx       # Contact 3D Earth
│   │   │   ├── Stars.jsx       # Background starfield
│   │   │   └── index.js
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CTAButtons.jsx
│   │   ├── Experience.jsx
│   │   ├── Greeting.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── Tech.jsx
│   │   ├── Works.jsx
│   │   └── index.js
│   ├── constants/
│   │   └── index.js        # Central data (text, links, projects)
│   ├── hoc/
│   │   └── SectionWrapper.jsx
│   ├── utils/
│   │   └── motion.js       # Framer Motion configs
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css           # Global styles and font imports
├── .env                    # Environment variables (not committed)
├── index.html
├── package.json
├── tailwind.config.cjs
└── vite.config.js
```

## 🛠️ Customization

### Updating content
All text content lives in `src/constants/index.js`. You can update:
- **Nav links**: the navigation menu items.
- **Services**: the cards in the About section.
- **Technologies**: skill icons and levels.
- **Experiences**: work history (each entry has a `skills` array).
- **Projects**: portfolio items. Set `source_code_link` to `""` to hide the link button for private projects.

### Changing fonts
Fonts are imported in `src/index.css`. To change them, update the Google Fonts import URL and the Tailwind classes in the matching components.

---

<div align="center">
  Made with ❤️ by <b>Sahana MS</b>
</div>