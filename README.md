# 🎓 Legal Student Copilot

> AI-powered learning platform for law students and junior lawyers. Master legal concepts, practice with AI-generated exams, and polish your drafts with explainable AI workflows.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.10+-blue.svg)
![Next.js](https://img.shields.io/badge/next.js-14+-black.svg)
![FastAPI](https://img.shields.io/badge/fastapi-0.109+-green.svg)

---

## ⚡ Features

### 🤖 Three Specialized AI Agents

1. **AI Tutor** 📚
   - Ask legal doctrine questions and receive cited answers
   - RAG (Retrieval-Augmented Generation) for grounded responses
   - Human-readable reasoning steps
   - External web search integration for up-to-date information

2. **Examiner** ✍️
   - Generate custom exam questions calibrated to your topic
   - Timed practice sessions (45 minutes)
   - Rubric-based grading with detailed feedback
   - Unlimited practice opportunities

3. **Supervisor** 📝
   - Submit legal drafts for partner-grade review
   - Line-by-line editing suggestions
   - Issue spotting with severity ratings
   - Track revisions and improvements

---

## 🎯 Problem It Solves

Law students face significant challenges:
- **43%** experience depression
- **28%** fail the bar exam on first attempt
- **70%** struggle with reading volume (800+ pages/week)
- **65%** can't spot issues effectively on exams
- Students wait **2-6 weeks** for feedback on assignments
- Bar prep courses cost **£3,000-£5,000+**

**Legal Student Copilot provides:**
- ✅ 24/7 AI tutoring and support
- ✅ Instant feedback on practice answers
- ✅ Unlimited exam practice opportunities
- ✅ Citation-backed legal research
- ✅ Professional-grade draft reviews
- ✅ Free/affordable alternative to expensive prep courses

---

## 🏗️ Architecture

```
legal_student/
├── backend/          # FastAPI backend with AI services
│   ├── app/
│   │   ├── api/      # API route handlers
│   │   ├── core/     # Configuration & database
│   │   ├── models/   # Database models
│   │   ├── schemas/  # Pydantic schemas
│   │   └── services/ # AI agent implementations
│   └── docs/         # API documentation
│
└── frontend/         # Next.js frontend with modern UI
    ├── src/
    │   ├── app/      # App router pages
    │   ├── components/ # Reusable components
    │   └── lib/      # API client & utilities
    └── public/       # Static assets
```

---

## 🛠️ Tech Stack

### Backend
- **FastAPI** - High-performance Python web framework
- **Gemini AI** - Google's latest AI model (gemini-2.0-flash)
- **PostgreSQL + pgvector** - Vector database for RAG
- **Pydantic** - Data validation and settings management
- **httpx** - Async HTTP client for web search

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **next-themes** - Dark mode support

### AI/ML Features
- **RAG (Retrieval-Augmented Generation)** - Grounded AI responses
- **Vector Embeddings** - Semantic search over legal documents
- **Web Search Integration** - Real-time external information retrieval
- **Structured Output Parsing** - Consistent, reliable AI responses

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.10+** with pip
- **Node.js 18+** with npm
- **PostgreSQL 14+** with pgvector extension
- **Gemini API Key** ([Get one here](https://makersuite.google.com/app/apikey))

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/legal_student.git
cd legal_student
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

# Install dependencies
pip install -e .

# Create .env file (see backend/.env.example)
# Add your Gemini API key and database URL

# Run database migrations (if applicable)
# python -m alembic upgrade head

# Start the backend server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend will be available at: `http://localhost:8000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file (see frontend/.env.example)
# Add your backend URL (defaults to http://localhost:8000)

# Start the development server
npm run dev
```

Frontend will be available at: `http://localhost:3000`

---

## 📋 Environment Variables

### Backend (`backend/.env`)
```env
GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL=postgresql://user:password@localhost:5432/legal_student
REDIS_URL=redis://localhost:6379/0
ALLOWED_ORIGINS=["http://localhost:3000"]
ENABLE_WEB_SEARCH=false
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

See `.env.example` files in each directory for full configuration options.

---

## 📚 Documentation

- **Backend API Docs:** `http://localhost:8000/docs` (Swagger UI)
- **Backend README:** [backend/README.md](backend/README.md)
- **Frontend README:** [frontend/README.md](frontend/README.md)
- **API Reference:** [backend/docs/api.md](backend/docs/api.md)
- **Dark Mode Guide:** [frontend/DARK_MODE_IMPROVEMENTS.md](frontend/DARK_MODE_IMPROVEMENTS.md)

---

## 🎨 Features Showcase

### Modern 2025 UI
- ✨ Glassmorphism design with premium gradients
- 🌙 Smooth dark mode with animated theme toggle
- 📱 Fully responsive design
- ♿ WCAG accessibility compliant
- 🎯 Intuitive navigation and user flow

### AI-Powered Features
- 🔍 Semantic search with vector embeddings
- 📖 Citation tracking with paragraph-level references
- 🌐 Optional web search for external sources
- 💡 Explainable AI with reasoning steps
- ⚡ Fast responses (< 2 seconds typical)

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## 🚢 Deployment

### Backend Deployment
- Deploy to **Railway**, **Render**, or **AWS**
- Ensure PostgreSQL with pgvector extension is available
- Set environment variables in deployment platform
- Use `gunicorn` or `uvicorn` for production

### Frontend Deployment
- Deploy to **Vercel**, **Netlify**, or **AWS Amplify**
- Set `NEXT_PUBLIC_BACKEND_URL` to your production backend
- Automatic deployment on git push (if configured)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Google Gemini AI** for powering the AI agents
- **FastAPI** for the excellent backend framework
- **Next.js** for the modern frontend framework
- Law students everywhere for inspiration and feedback

---

## 📞 Contact

For questions, feedback, or collaboration opportunities:
- GitHub Issues: [Create an issue](https://github.com/yourusername/legal_student/issues)
- LinkedIn: [Your LinkedIn Profile]
- Email: your.email@example.com

---

## 🗺️ Roadmap

### Current Version (v1.0)
- ✅ AI Tutor with RAG
- ✅ Practice Exam Generator
- ✅ Draft Review System
- ✅ Modern UI with dark mode
- ✅ Web search integration

### Future Enhancements
- [ ] User authentication and profiles
- [ ] Progress tracking and analytics
- [ ] Flashcard generation
- [ ] Spaced repetition system
- [ ] Collaborative study groups
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced legal research tools
- [ ] Integration with legal databases
- [ ] Custom document ingestion

---

## 📊 Statistics

Did you know?
- **43%** of law students experience depression
- **28%** fail the bar exam on first attempt
- **70%** struggle with reading volume
- **£165,000+** average law school debt

**Let's use AI to make legal education better!** 🚀

---

**Built with ❤️ for law students worldwide**
