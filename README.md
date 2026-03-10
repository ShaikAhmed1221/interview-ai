# AI-Powered Job Preparation & Resume Optimization Platform

A production-ready GenAI platform that analyzes resumes against job descriptions, detects skill gaps, generates interview questions, and produces ATS-optimized resumes — all powered by the Gemini API.

---

## Tech Stack

`React.js` `Node.js` `Express.js` `MongoDB` `JWT` `Gemini API` `Puppeteer`

---

## Features

- **Resume Upload & Analysis** — Upload your resume and paste a job description for instant AI analysis
- **Skill Extraction** — Gemini API identifies key skills from both resume and job description
- **Skill Gap Detection** — AI pinpoints missing skills and suggests areas for improvement
- **Interview Question Generation** — Generates role-specific interview questions tailored to the job
- **ATS-Optimized Resume Export** — Dynamically generates and exports polished, ATS-friendly PDFs via Puppeteer
- **JWT Authentication** — Secure login with token blacklisting for enhanced session security
- **Modular REST API** — Clean, scalable Express.js architecture with well-defined API boundaries

---

## Project Structure

```
ai-resume-platform/
├── client/                  # React.js frontend
│   ├── src/
│   │   ├── components/      # Upload, Results, Resume Preview UI
│   │   ├── pages/           # Dashboard, Analysis, Export pages
│   │   └── context/         # Auth context
├── server/                  # Node.js + Express backend
│   ├── routes/              # API route definitions
│   ├── controllers/         # AI analysis & resume logic
│   ├── models/              # Mongoose schemas
│   ├── middleware/          # JWT auth & token blacklist
│   └── utils/               # Puppeteer PDF generation
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Gemini API key ([Get one here](https://aistudio.google.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/shaik-ahmed-ali/ai-resume-platform.git
cd ai-resume-platform

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

### Run the App

```bash
# Start backend
cd server && npm run dev

# Start frontend
cd client && npm start
```

---

## Author

**Shaik Ahmed Ali**
[LinkedIn](https://www.linkedin.com/in/shaik-ahmed-ali-130b80253/) · shaikahmed.ali1221@gmail.com
