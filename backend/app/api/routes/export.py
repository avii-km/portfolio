from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from ...models.resume import Resume
from ...api.deps import get_db
from ...services.pdf_generator import generate_resume_pdf


router = APIRouter()


@router.get("/resumes/{resume_id}/export/pdf")
def export_resume_pdf(resume_id: int, db: Session = Depends(get_db)):
    """Export resume as PDF"""
    
    # Get resume
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    # Convert resume to dict
    resume_data = {
        "full_name": resume.full_name,
        "email": resume.email,
        "phone": resume.phone,
        "location": resume.location,
        "linkedin": resume.linkedin,
        "website": resume.website,
        "summary": resume.summary,
        "education": resume.education or [],
        "experience": resume.experience or [],
        "projects": resume.projects or [],
        "achievements": resume.achievements or [],
        "technical_skills": resume.technical_skills,
        "soft_skills": resume.soft_skills,
    }
    
    # Generate PDF
    pdf_file = generate_resume_pdf(resume_data, resume.template)
    
    # Return as streaming response
    filename = f"{resume.full_name.replace(' ', '_')}_Resume_{resume.template}.pdf"
    
    return StreamingResponse(
        pdf_file,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )
