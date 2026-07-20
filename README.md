# 🤖 AI Resume Screening System

An AI-powered Resume Screening System that automates candidate evaluation by analyzing resumes against job descriptions using **Google Gemini AI**. The application helps recruiters quickly identify the best candidates through AI-driven resume analysis, skill extraction, candidate ranking, and match scoring.

---

## 📌 Overview

Recruiters often spend significant time manually reviewing resumes. This project streamlines the hiring process by leveraging Artificial Intelligence to analyze resumes, compare them with job descriptions, and rank candidates based on relevance.

The system provides detailed feedback including:
- Match Score
- Matching Skills
- Missing Skills
- Candidate Strengths
- Improvement Suggestions

---

## ✨ Features

- 🔐 Secure Recruiter Login & Registration using JWT Authentication
- 📄 Upload resumes in PDF format
- 💼 Create and manage Job Descriptions
- 🤖 AI-powered Resume Analysis using Google Gemini
- 📊 Resume Ranking based on Job Description
- ⭐ Match Score Calculation
- 🧠 Skill Extraction
- ❌ Missing Skill Detection
- 📋 Candidate Evaluation Summary
- 📱 Responsive React Dashboard
- 🔍 Easy-to-use Recruiter Interface

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Axios
- React Router

### Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- REST APIs

### Database
- MySQL

### Artificial Intelligence
- Google Gemini API

### Tools & Technologies
- Maven
- Git
- GitHub
- Postman

---

## 🏗️ System Architecture

```
                    Recruiter
                        │
                        ▼
              React.js Frontend
                        │
                        ▼
          Spring Boot REST APIs
                        │
             JWT Authentication
                        │
          Resume Upload (PDF)
                        │
                        ▼
             Google Gemini API
                        │
      AI Resume Analysis & Ranking
                        │
                        ▼
                 MySQL Database
```

---

## 📂 Project Structure

```
AIResumeScreeningSystem/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── application.properties
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│
├── README.md
└── .gitignore
```

---

## 🚀 Installation

### Clone the Repository

```bash
git clone https://github.com/DeepaPalle/AIResumeScreeningSystem.git

cd AIResumeScreeningSystem
```

---

## ⚙️ Backend Setup

Navigate to backend folder

```bash
cd backend
```

Configure your MySQL database inside

```
application.properties
```

Example

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/resume_db
spring.datasource.username=root
spring.datasource.password=your_password
```

Run Spring Boot

```bash
mvn spring-boot:run
```

Backend runs on

```
http://localhost:8080
```

---

## ⚙️ Frontend Setup

Navigate to frontend

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Start React application

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 🔑 Configure Gemini API

Create an environment file.

Example

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Get your API key from

https://aistudio.google.com/app/apikey

---

## 📷 Screenshots

### Login Page

_Add login screenshot here_

---

### Dashboard

_Add dashboard screenshot here_

---

### Resume Upload

_Add upload screenshot here_

---

### AI Resume Analysis

_Add analysis screenshot here_

---

### Candidate Ranking

_Add ranking screenshot here_

---

## 🔄 Workflow

1. Recruiter logs into the system.
2. Create or select a Job Description.
3. Upload candidate resumes (PDF).
4. AI extracts resume information.
5. Google Gemini compares resumes with the job description.
6. System generates:
   - Match Score
   - Matching Skills
   - Missing Skills
   - Candidate Strengths
   - Suggestions
7. Candidates are ranked according to relevance.

---

## 💡 AI Features

- Resume Parsing
- Skill Extraction
- Job Description Matching
- Candidate Ranking
- AI-generated Candidate Feedback
- Missing Skill Identification
- Match Score Generation

---

## 📈 Resume Highlights

- Developed a full-stack AI Resume Screening System using **React.js, Spring Boot, MySQL, and Google Gemini AI**.
- Built secure REST APIs with **Spring Security** and **JWT Authentication**.
- Integrated **Google Gemini API** for intelligent resume analysis and candidate evaluation.
- Automated candidate ranking through AI-based job description matching and skill extraction.
- Designed a responsive recruiter dashboard for managing resumes and hiring workflows.

---

## 🚀 Future Enhancements

- Bulk Resume Upload
- Resume OCR Support
- Interview Scheduling
- Email Notifications
- Resume Analytics Dashboard
- AI Chatbot for Recruiters
- Export Candidate Reports as PDF
- Multi-role Authentication
- Cloud Deployment (AWS/Azure)

---

## 👩‍💻 Author

**Deepa Palle**

🎓 B.Tech – Computer Science & Engineering

📧 Email: **palledeepa2004@gmail.com**

💼 LinkedIn: **https://linkedin.com/in/deepa-palle**

💻 GitHub: **https://github.com/DeepaPalle**

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub. It helps others discover the project and motivates future improvements.