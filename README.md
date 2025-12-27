# Resume Generator - Full Stack Application

A modern, full-stack resume generator application that creates professional resumes with multiple stunning templates. Built with FastAPI (Python) backend and Next.js (TypeScript) frontend.

## ✨ Features

- **6 Beautiful Templates**: Modern, Creative, Tech, Executive, Minimalist, and Bold designs
- **Multi-Resume Generation**: Create 6 different resume designs from a single form submission
- **AI Content Enhancement**: Improve your resume content with AI-powered suggestions
- **Comments & Feedback**: Add comments and apply revisions to your resumes
- **Version History**: Track and restore previous versions of your resumes
- **PDF Export**: Download your resumes as professional PDF files
- **Responsive Design**: Beautiful UI that works on all devices

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend will be available at `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

**Important**: Create a `.env.local` file in the frontend directory:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📁 Project Structure

```
abc/
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   └── services/       # Business logic
│   └── requirements.txt
│
├── frontend/               # Next.js Frontend
│   ├── src/
│   │   ├── app/           # Next.js pages
│   │   ├── components/    # React components
│   │   └── lib/           # Utilities & API
│   └── package.json
│
└── README.md
```

## 🎨 Templates

1. **Modern Professional** - Clean blue accents, professional layout
2. **Creative Designer** - Pink gradients, artistic with rounded cards
3. **Tech/Developer** - Dark terminal theme with green text
4. **Executive** - Elegant serif fonts, gold accents
5. **Minimalist** - Ultra-clean, light typography
6. **Bold & Colorful** - Vibrant purple/pink/cyan gradients

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **SQLite** - Database (development)
- **Pydantic** - Data validation
- **ReportLab** - PDF generation

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

## 📝 API Endpoints

### Resumes
- `POST /api/resumes` - Create a new resume
- `GET /api/resumes` - List all resumes
- `GET /api/resumes/{id}` - Get a specific resume
- `PUT /api/resumes/{id}` - Update a resume
- `DELETE /api/resumes/{id}` - Delete a resume
- `POST /api/resumes/{id}/enhance` - Enhance resume content
- `GET /api/resumes/{id}/export/pdf` - Export resume as PDF

### Comments
- `POST /api/resumes/{id}/comments` - Add a comment
- `GET /api/resumes/{id}/comments` - List comments
- `POST /api/comments/{id}/apply` - Apply a comment

### Revisions
- `GET /api/resumes/{id}/revisions` - List revisions
- `POST /api/resumes/{id}/restore/{revision_id}` - Restore a revision

## 🎯 Usage

1. **Create Resume**: Fill out the form with your details
2. **Generate**: Click "Generate 6 Resume Designs" to create all templates
3. **View**: Browse through your 6 different resume designs
4. **Download**: Export your favorite design as PDF
5. **Enhance**: Use AI to improve your content
6. **Iterate**: Add comments and make revisions

## 🌟 Features in Detail

### Multi-Template Generation
Submit your information once and get 6 professionally designed resumes instantly. Each template has a unique visual style optimized for different industries and preferences.

### AI Content Enhancement
Automatically improve your resume content with:
- Strong action verbs
- Professional language
- Proper capitalization
- Industry-standard formatting

### Version Control
Track all changes to your resumes with automatic version history. Restore any previous version with a single click.

### Comments & Collaboration
Add feedback and suggestions to specific sections of your resume. Apply changes directly from comments.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Divyanshjain

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with ❤️ using FastAPI and Next.js
