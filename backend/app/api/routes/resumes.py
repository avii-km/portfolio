from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ...models.resume import Resume
from ...models.revision import Revision
from ...schemas.resume import ResumeCreate, ResumeUpdate, ResumeResponse
from ...api.deps import get_db
import json


router = APIRouter()


@router.post("/", response_model=ResumeResponse, status_code=status.HTTP_201_CREATED)
def create_resume(resume: ResumeCreate, db: Session = Depends(get_db)):
    """Create a new resume"""
    
    # Convert Pydantic models to dict for JSON storage
    db_resume = Resume(
        full_name=resume.full_name,
        email=resume.email,
        phone=resume.phone,
        location=resume.location,
        linkedin=resume.linkedin,
        website=resume.website,
        summary=resume.summary,
        education=[item.model_dump() for item in resume.education],
        experience=[item.model_dump() for item in resume.experience],
        projects=[item.model_dump() for item in resume.projects],
        achievements=[item.model_dump() for item in resume.achievements],
        technical_skills=resume.technical_skills,
        soft_skills=resume.soft_skills,
        template=resume.template
    )
    
    db.add(db_resume)
    db.commit()
    db.refresh(db_resume)
    
    # Create initial revision
    create_revision(db, db_resume, "Initial version")
    
    return db_resume


@router.get("/{resume_id}", response_model=ResumeResponse)
def get_resume(resume_id: int, db: Session = Depends(get_db)):
    """Get a resume by ID"""
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    return resume


@router.get("/", response_model=List[ResumeResponse])
def list_resumes(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """List all resumes with pagination"""
    resumes = db.query(Resume).offset(skip).limit(limit).all()
    return resumes


@router.put("/{resume_id}", response_model=ResumeResponse)
def update_resume(resume_id: int, resume_update: ResumeUpdate, db: Session = Depends(get_db)):
    """Update a resume"""
    db_resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not db_resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    # Update fields
    update_data = resume_update.model_dump(exclude_unset=True)
    
    # Convert nested Pydantic models to dicts
    for key in ["education", "experience", "projects", "achievements"]:
        if key in update_data and update_data[key] is not None:
            update_data[key] = [item.model_dump() if hasattr(item, 'model_dump') else item 
                               for item in update_data[key]]
    
    for key, value in update_data.items():
        setattr(db_resume, key, value)
    
    db.commit()
    db.refresh(db_resume)
    
    # Create revision for update
    create_revision(db, db_resume, "Manual update")
    
    return db_resume


@router.delete("/{resume_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_resume(resume_id: int, db: Session = Depends(get_db)):
    """Delete a resume"""
    db_resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not db_resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    db.delete(db_resume)
    db.commit()
    return None


@router.post("/{resume_id}/enhance", response_model=ResumeResponse)
def enhance_resume(resume_id: int, db: Session = Depends(get_db)):
    """Enhance resume content using AI"""
    from ...services.content_enhancer import enhance_resume_content
    
    db_resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not db_resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    # Enhance content
    enhanced_data = enhance_resume_content(db_resume)
    
    # Update resume with enhanced content
    for key, value in enhanced_data.items():
        if hasattr(db_resume, key):
            setattr(db_resume, key, value)
    
    db.commit()
    db.refresh(db_resume)
    
    # Create revision
    create_revision(db, db_resume, "Content enhancement applied")
    
    return db_resume


def create_revision(db: Session, resume: Resume, description: str):
    """Helper function to create a revision"""
    # Get latest version number
    latest_revision = db.query(Revision).filter(
        Revision.resume_id == resume.id
    ).order_by(Revision.version_number.desc()).first()
    
    version_number = (latest_revision.version_number + 1) if latest_revision else 1
    
    # Create snapshot
    resume_data = {
        "full_name": resume.full_name,
        "email": resume.email,
        "phone": resume.phone,
        "location": resume.location,
        "linkedin": resume.linkedin,
        "website": resume.website,
        "summary": resume.summary,
        "education": resume.education,
        "experience": resume.experience,
        "projects": resume.projects,
        "achievements": resume.achievements,
        "technical_skills": resume.technical_skills,
        "soft_skills": resume.soft_skills,
        "template": resume.template
    }
    
    revision = Revision(
        resume_id=resume.id,
        version_number=version_number,
        resume_data=resume_data,
        change_description=description
    )
    
    db.add(revision)
    db.commit()
