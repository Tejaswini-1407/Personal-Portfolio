# Kumbha Sai Lakshmi Tejaswini — Personal Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Visit_Site-a879ff?style=for-the-badge&logo=vercel&logoColor=white)](https://personal-portfolio-coral-two.vercel.app/)

A modern, colourful and responsive personal portfolio showcasing my education, technical skills, full-stack projects, internship experience and certifications.

## Live Website

**Portfolio:** [personal-portfolio-coral-two.vercel.app](https://personal-portfolio-coral-two.vercel.app/)

**GitHub:** [Tejaswini-1407/Personal-Portfolio](https://github.com/Tejaswini-1407/Personal-Portfolio)

![Portfolio social preview](./public/og.png)

---

## About Me

I am **Kumbha Sai Lakshmi Tejaswini**, a Computer Science and Engineering student at VIT-AP University and an aspiring Full-Stack Web Developer.

I have hands-on experience building AI-powered applications, full-stack websites and IoT systems. I enjoy developing responsive interfaces, creating APIs, working with databases and deploying complete applications.

My current interests include:

- Full-stack web development
- React and Next.js applications
- Node.js and Express.js APIs
- MongoDB and MySQL
- AI integrations using the Gemini API
- Responsive and accessible user interfaces
- Cloud deployment with Vercel and Render

---

## Portfolio Features

- Modern dark, colourful visual design
- Responsive layout for mobile, tablet and desktop
- Sticky navigation with smooth scrolling
- Animated hero section with professional photograph
- About Me section
- Reverse-chronological education timeline
- Categorized technical skills
- Interactive featured-project cards
- Internship experience section
- Certifications section
- Direct email, phone, LinkedIn and GitHub links
- Downloadable resume
- Smooth scroll-reveal animations
- Mobile navigation menu
- Reduced-motion accessibility support
- Keyboard-accessible navigation
- SEO and social-sharing metadata
- Custom Open Graph preview image
- Optimized images using Next.js
- Production deployment on Vercel

No contact form, backend service or artificial skill ratings are used.

---

## Portfolio Sections

1. Home
2. About
3. Education
4. Technical Skills
5. Featured Projects
6. Experience and Internships
7. Certifications
8. Contact
9. Professional Footer

---

## Featured Projects

### AI Study Assistant

A full-stack AI-powered study platform that allows students to upload PDFs and generate summaries, answers, quizzes and flashcards. It includes user authentication, quiz-score tracking and private saved study history.

**Technologies:** React, Node.js, Express.js, MongoDB, Gemini API and JWT

- [Live Demo](https://ai-study-assistant-psi-dusky.vercel.app/)
- [GitHub Repository](https://github.com/Tejaswini-1407/ai-study-assistant)

### FocusFlow

A student productivity concept featuring a responsive SaaS-style landing page, local task planner, FAQ accordion and browser-based task storage.

**Technologies:** React, Vite, CSS, Lucide React and localStorage

- [Live Demo](https://focusflow-ai-website.vercel.app/)
- [GitHub Repository](https://github.com/Tejaswini-1407/focusflow-ai-website)

### PickSmart

A responsive full-stack e-commerce website where users can browse products, manage a local shopping cart and complete a Razorpay test-mode checkout.

**Technologies:** HTML, CSS, JavaScript, Node.js, Express.js and Razorpay API

- [Live Demo](https://picksmart-razorpay.onrender.com/)
- [GitHub Repository](https://github.com/Tejaswini-1407/picksmart-dummy)

### Gmail Analyzer

A web application that authenticates users with Gmail OAuth, searches inbox messages by keyword, displays email information and stores search results in MongoDB.

**Technologies:** Node.js, Express.js, Gmail API, Google OAuth, MongoDB and EJS

- [GitHub Repository](https://github.com/Tejaswini-1407/gmail-analyzer)

### InAmigos NGO Awareness Website

A responsive NGO awareness website developed and deployed during my AI Web Development internship at InAmigos Foundation.

**Technologies:** HTML, CSS and JavaScript

- [Live Demo](https://tejaswini-1407.github.io/inamigos-ngo-awareness/)

### IoT Smart Safety and Health Monitoring

An Arduino-based system created for real-time health monitoring, with sensor information connected to ThingSpeak.

**Technologies:** Arduino, Arduino IDE, ThingSpeak and IoT

---

## Technical Skills

### Frontend

- React
- HTML
- CSS
- Vite

### Backend

- Node.js
- Express.js
- JWT
- REST APIs

### Databases

- MongoDB
- MySQL

### Programming Languages

- Java
- JavaScript
- C
- SQL

### AI and APIs

- Gemini API
- Gmail API

### Tools and Deployment

- Git
- GitHub
- Postman
- Arduino IDE
- Vercel
- Render

---

## Portfolio Technology Stack

| Category | Technologies |
| --- | --- |
| Framework | Next.js 16 |
| UI Library | React 19 |
| Styling | CSS and Tailwind CSS tooling |
| Language | TypeScript |
| Image Optimization | Next.js Image |
| Code Quality | ESLint |
| Testing | Node.js Test Runner |
| Deployment | Vercel |
| Version Control | Git and GitHub |

---

## Project Structure

```text
Personal-Portfolio/
├── app/
│   ├── globals.css          # Global styles, responsive layout and animations
│   ├── layout.tsx           # Page metadata and root layout
│   ├── page.tsx             # Main route
│   └── portfolio.tsx        # Portfolio content and interactive components
├── public/
│   ├── tejaswini-profile.png
│   ├── KumbhaSaiLakshmiTejaswini_FullStackresume.pdf
│   ├── og.png
│   └── favicon.svg
├── tests/
│   └── rendered-html.test.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) 22.13 or newer
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Tejaswini-1407/Personal-Portfolio.git
cd Personal-Portfolio
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Checks the application and tests with ESLint |
| `npm run typecheck` | Runs TypeScript validation |
| `npm test` | Builds the project and runs portfolio-content tests |

---

## Production Build

Create an optimized build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

The project generates a statically optimized home page suitable for fast deployment on Vercel.

---

## Deploying on Vercel

### Deploy from GitHub

1. Push the project to GitHub.
2. Visit [vercel.com/new](https://vercel.com/new).
3. Import the `Tejaswini-1407/Personal-Portfolio` repository.
4. Keep the detected framework as **Next.js**.
5. Keep the default build settings.
6. Click **Deploy**.

No environment variables are required.

### Automatic Deployments

After connecting the repository to Vercel:

- Every push to `main` creates a new production deployment.
- Pull requests can receive preview deployments.
- Vercel automatically provides HTTPS and CDN delivery.

---

## Accessibility and Performance

The portfolio includes:

- Semantic page sections
- Descriptive image alternative text
- Keyboard-accessible navigation
- Visible focus behavior
- Responsive mobile navigation
- Appropriate colour contrast
- Reduced-motion support through `prefers-reduced-motion`
- Optimized profile-image loading
- Static page generation
- Secure external links using `noopener noreferrer`

---

## SEO and Social Sharing

The website includes:

- Descriptive page title and summary
- Relevant portfolio keywords
- Author metadata
- Canonical URL support
- Open Graph metadata
- X/Twitter large-image metadata
- Custom social-sharing image
- Automatic production URL detection using Vercel environment variables

---

## Contact

I am open to internship opportunities, entry-level Full-Stack Web Development roles and collaborations.

- **Email:** [kumbhasailakshmitejaswini@gmail.com](mailto:kumbhasailakshmitejaswini@gmail.com)
- **Phone:** [+91 63053 24424](tel:+916305324424)
- **LinkedIn:** [linkedin.com/in/sailakshmitejaswini](https://www.linkedin.com/in/sailakshmitejaswini/)
- **GitHub:** [github.com/Tejaswini-1407](https://github.com/Tejaswini-1407)
- **Portfolio:** [personal-portfolio-coral-two.vercel.app](https://personal-portfolio-coral-two.vercel.app/)

---

## Author

**Kumbha Sai Lakshmi Tejaswini**

Computer Science and Engineering Student  
Aspiring Full-Stack Web Developer

If you find this portfolio useful or inspiring, consider giving the repository a star.
