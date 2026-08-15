<div align="center">

# Ravi Tejesh Nagasarapu
### Personal Portfolio Website

**CSE Student · AI Major · Aspiring Software / Backend Developer**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![No Framework](https://img.shields.io/badge/Framework-None%20(Vanilla)-2ea44f?style=flat)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?style=flat&logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/License-Restricted-lightgrey?style=flat)

</div>

---

## Overview

This repository is the source code for my personal developer portfolio a fast, fully responsive, single page site built **entirely with vanilla HTML, CSS, and JavaScript** (no frontend framework, no build step). It's designed to give **recruiters, hiring managers, and engineering teams** a quick, structured, and credible view of my work: engineering projects, an internship, technical skills, certifications, and a downloadable resume.

The site itself doubles as a demonstration of frontend engineering ability responsive layout systems, animation, accessibility, and performance optimization rather than just a static resume page.

---

## Highlights

- 🎯 **Zero dependencies at runtime** - plain HTML/CSS/JS, no React/Vue/build tooling required to run or deploy
- ⚡ **Performance first architecture** - resource preloading, deferred scripts, WebP images, and layout shift prevention
- 🌗 **System aware theming** - detects OS light/dark preference and persists the user's choice
- ♿ **Accessibility-conscious** - semantic HTML5, ARIA attributes, logical heading hierarchy, keyboard friendly modals
- 📄 **In browser PDF viewer** - resume and certificates open in a custom PDF.js viewer with zoom and page navigation, not a raw file download
- ✉️ **Working contact form** - EmailJS integration, no backend server required
- 📱 **Fully responsive** - tuned across 26+ breakpoints for desktop, tablet, and mobile

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Markup** | HTML5 (semantic structure, ARIA) |
| **Styling** | CSS3 custom properties (design tokens), Flexbox/Grid, `backdrop filter` glassmorphism, keyframe animations |
| **Behavior** | Vanilla JavaScript (ES6+), modular `init*()` architecture |
| **Document Viewer** | [PDF.js](https://mozilla.github.io/pdf.js/) - custom built resume & certificate viewer with zoom/page controls |
| **Contact** | [EmailJS](https://www.emailjs.com/) - serverless contact form delivery |
| **Icons / Type** | Font Awesome, Devicon, Google Fonts (Inter, Poppins) |
| **Hosting** | Static hosting GitHub Pages / Netlify / Vercel |

---

## Site Features

<table>
<tr>
<td valign="top" width="33%">

**Interface**
- Responsive desktop / tablet / mobile layouts
- Glassmorphism inspired UI
- Dark & light themes with OS aware detection (`prefers color scheme`)
- Theme preference persisted via `localStorage`
- Scroll progress indicator
- Responsive navbar + mobile menu

</td>
<td valign="top" width="33%">

**Interaction & Animation**
- Animated loading screen
- Scroll reveal animations (`IntersectionObserver`)
- Hero particle background & parallax
- Magnetic buttons & ripple effects
- Dynamic project filtering
- Project / certificate detail modals

</td>
<td valign="top" width="33%">

**Engineering Details**
- Modular JS: one `init()` per feature (navbar, theme, loader, particles, modals, etc.)
- Custom PDF.js resume/certificate viewer (zoom, page scroll, text layer handling)
- Basic image protection handling
- EmailJS powered contact form with field validation
- No frontend framework pure DOM APIs

</td>
</tr>
</table>

---

## Performance & Accessibility

Built with a performance first mindset rather than bolted on afterward:

- **Critical rendering path** - resource preloading, deferred JavaScript, optimized asset delivery
- **Core Web Vitals** - WebP images, responsive image sizing, reserved aspect ratios, and font loading strategy to minimize layout shift
- **Reported Lighthouse scores:** **97/100** (Desktop) · **92+** (Mobile)
- **Accessibility** - semantic HTML5, logical heading hierarchy, ARIA attributes, and accessible color contrast for screen reader and keyboard usability

---

## Featured Projects

The portfolio showcases the following engineering projects. Click a project to expand its key features and tech stack.

<details>
<summary><strong>1. VidForge Java Powered YouTube Media Downloader</strong></summary>

<br>

A Java based media downloading application that orchestrates `yt-dlp` and `FFmpeg` through a structured backend pipeline.

- Concurrent download sessions with cancellation support
- Retry handling with exponential backoff
- Real time progress via Server Sent Events
- Thumbnail caching & partial file cleanup
- Modular backend architecture, external process orchestration

**Tech:** `Java` `Java HTTP Server` `yt-dlp` `FFmpeg` `Server-Sent Events` `Concurrency` `Java NIO`
**GitHub:** https://github.com/Ravitejeshnagasarapu/VidForge

</details>

<details>
<summary><strong>2. Natural Language to SQL Compiler</strong></summary>

<br>

A full stack compiler that converts Controlled English queries into executable SQL through a multi-stage compilation pipeline.

- Lexical analysis → recursive descent parsing → AST construction
- Schema aware semantic validation & SQL safety checks
- SQL code generation with SQLite execution
- Interactive compiler visualization

**Tech:** `Python` `FastAPI` `Uvicorn` `Compiler Design` `AST` `SQL` `SQLite` `JavaScript`
**GitHub:** https://github.com/Ravitejeshnagasarapu/Controlled-Natural-Language-to-SQL-Compiler

</details>

<details>
<summary><strong>3. SIOTDA - Secure IoT Device Authentication</strong></summary>

<br>

A full stack IoT security system implementing secure device authentication and encrypted communication.

- HMAC-SHA256 challenge response authentication
- AES-256-GCM encrypted messaging with nonce-based replay protection
- REST + WebSocket communication, security logging
- Replay, impersonation, and MITM attack simulations

**Tech:** `Python` `Flask` `Flask-SocketIO` `SQLite` `HMAC-SHA256` `AES-256-GCM` `Web Crypto API`
**GitHub:** https://github.com/Ravitejeshnagasarapu/Secure-IoT-Device-Authentication-Using-Lightweight-Cryptography

</details>

<details>
<summary><strong>4. ConnectSphere - Multi-User LAN Video Conferencing</strong></summary>

<br>

A client-server LAN video conferencing system built from low-level socket programming - no WebRTC.

- TCP/UDP communication, multithreaded architecture
- Real-time video/audio streaming, screen sharing
- Public chat, private messaging, file transfer
- Centralized audio mixing & synchronization

**Tech:** `Python` `TCP/IP` `UDP` `Socket Programming` `Multithreading` `OpenCV` `PyAudio` `CustomTkinter`
**GitHub:** https://github.com/Ravitejeshnagasarapu/ConnectSphere-CN-Project

</details>

<details>
<summary><strong>5. Farmers Market - Full-Stack E-Commerce Platform</strong></summary>

<br>

A full-stack marketplace connecting farmers and customers with auth, product management, and checkout.

- Role-based workflows, product search & filtering
- Shopping cart, checkout, transaction history
- MySQL persistence, password hashing (Bcrypt)

**Tech:** `JavaScript` `Node.js` `Express.js` `MySQL` `REST API` `Sessions` `Multer` `Bcrypt`
**GitHub:** https://github.com/Ravitejeshnagasarapu/Farmers_market

</details>

<details>
<summary><strong>6. Adaptive Traffic Signal Control Using Reinforcement Learning</strong></summary>

<br>

An RL based traffic control system for a four way intersection using Q-Learning and SARSA.

- Markov Decision Process formulation, Q-Learning & SARSA agents
- Emergency vehicle priority, starvation prevention, fairness constraints
- Persistent Q-table checkpoints, WebSocket-based visualization

**Tech:** `Python` `Q-Learning` `SARSA` `MDP` `NumPy` `WebSockets` `AsyncIO` `Matplotlib`
**GitHub:** https://github.com/Ravitejeshnagasarapu/Adaptive-Traffic-Signal-Control-Using-Reinforcement-Learning

</details>

<details>
<summary><strong>7. Automated Bone Age Prediction from Hand Radiographs</strong></summary>

<br>

A deep learning pipeline using a pretrained ResNet-18 model on the RSNA Pediatric Bone Age Dataset.

- Medical image preprocessing & augmentation
- ResNet-18 transfer learning for regression
- Grad-CAM explainability, developmental-stage classification

**Tech:** `Python` `PyTorch` `Torchvision` `ResNet-18` `OpenCV` `Grad-CAM` `NumPy` `Pandas`
**GitHub:** https://github.com/Ravitejeshnagasarapu/Bone-Age-Assessment

</details>

<details>
<summary><strong>8. Multimodal Brain Tumor Segmentation Using Vision Language Models</strong></summary>

<br>

A multimodal medical imaging framework combining MRI features and radiology style text via CLIP embeddings and cross attention fusion.

- ResNet-34 image encoder + CLIP text encoder
- Cross-attention fusion, UNet-style segmentation decoder
- Hybrid loss (Dice + BCE + Focal), achieving **0.777 Dice / 0.694 IoU** on evaluation
- Grad-CAM, cross-modal attention, and t-SNE analysis for explainability

**Tech:** `Python` `PyTorch` `CLIP` `ResNet-34` `UNet` `Cross-Attention` `Grad-CAM`
**GitHub:** https://github.com/Ravitejeshnagasarapu/Multimodal-Brain-Tumor-Segmentation-using-BraTS-2020-with-VLM

</details>

---

## Internship Experience

### CodeTutor - Software Engineer Intern
**IIITDM Kancheepuram** · **May 2026 – July 2026**

Worked on an **LLM-powered interactive programming environment** for AI-assisted programming education.

- Built a dependency light vanilla JavaScript frontend integrated with Monaco Editor
- Refactored a legacy backend into a modular FastAPI architecture
- Integrated a Mistral-7B foundation model with language specific LoRA adapters and dynamic adapter hot swapping (Python, Java, JavaScript, Go, C++)
- Built secure multi language code execution workflows with centralized error handling
- Developed an interactive code analysis Diff Viewer and context aware AI tutoring

**Tech:** `Python` `FastAPI` `JavaScript` `Monaco Editor` `PyTorch` `Hugging Face Transformers` `PEFT / LoRA` `REST APIs`

---

## Technical Skills

| Category | Technologies |
|---|---|
| **Languages** | Java, Python, JavaScript, C, C++ |
| **Backend** | FastAPI, Flask, Node.js, Express.js, REST APIs |
| **Databases** | MySQL, SQLite, SQL |
| **AI / ML** | PyTorch, Transformers, LoRA / PEFT, Computer Vision, Reinforcement Learning |
| **Frontend** | HTML5, CSS3, JavaScript, Responsive Design |
| **Networking** | TCP/IP, UDP, Socket Programming, WebSockets, Server-Sent Events |
| **Systems** | Multithreading, Concurrency, Process Management, Java NIO |
| **Tools** | Git, GitHub, Maven, Gradle, Uvicorn |
| **Core CS** | OOP, Data Structures, Algorithms, DBMS, Computer Networks, Compiler Design |
| **Security** | HMAC-SHA256, AES-256-GCM, Authentication, Replay Protection |

---

## Project Structure

```text
Portfolio_v2/
├── README.md
├── index.html
├── style.css
├── script.js
├── src/
│   ├── images/
│   ├── Certificates/
│   └── Nagasarapu_Ravi_Tejesh_Backend_Resume.pdf
└── test/
```

---

## Getting Started

No build system or package installation is required it's a static site.

```bash
# 1. Clone the repository
git clone https://github.com/Ravitejeshnagasarapu/Portfolio_v2.git

# 2. Move into the project directory
cd Portfolio_v2

# 3. Serve it locally (any static server works)
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser or simply open `index.html` directly.

---

## Deployment

This is a static site and deploys cleanly to any static host:

- GitHub Pages
- Netlify
- Vercel
- Any static hosting provider

---

## Certifications & Virtual Experiences

Certifications and virtual experience programs featured on the site include:

`NPTEL` `AWS` `Electronic Arts` `TCS iON` `Skyscanner` `Verizon` `Mastercard` `Tata` `HP LIFE` `IIITDM Kancheepuram`

---

## Connect With Me

| | |
|---|---|
| 💼 **LinkedIn** | [linkedin.com/in/ravitejeshnagasarapu](https://linkedin.com/in/ravitejeshnagasarapu) |
| 🐙 **GitHub** | [github.com/Ravitejeshnagasarapu](https://github.com/Ravitejeshnagasarapu) |
| ✉️ **Email** | [ravitejeshnagasarapu@gmail.com](mailto:ravitejeshnagasarapu@gmail.com) |
| 📄 **Resume** | [Download PDF](./src/Nagasarapu_Ravi_Tejesh_Backend_Resume.pdf) |

Open to **Software Engineer**, **Backend Developer**, **Java Developer**, **SDE**, **Full-Stack Developer**, and **entry-level AI/ML Engineer** roles.

---

## License

This repository represents my personal portfolio and professional work. Unless otherwise stated, the content, personal branding, resume, images, and original project materials are **not licensed for redistribution or commercial reuse**.

<div align="center">

*If this portfolio helped you get to know my work, feel free to ⭐ the repo or reach out - I'd love to talk.*

</div>
