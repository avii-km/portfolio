from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ...models.revision import Revision
from ...models.resume import Resume
from ...schemas.revision import RevisionResponse
from ...api.deps import get_db


router = APIRouter()


@router.get("/resumes/{resume_id}/revisions", response_model=List[RevisionResponse])
def get_resume_revisions(resume_id: int, db: Session = Depends(get_db)):
    """Get all revisions for a resume"""
    
    # Verify resume exists
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    revisions = db.query(Revision).filter(
        Revision.resume_id == resume_id
    ).order_by(Revision.version_number.desc()).all()
    
    return revisions


@router.get("/revisions/{revision_id}", response_model=RevisionResponse)
def get_revision(revision_id: int, db: Session = Depends(get_db)):
    """Get a specific revision"""
    
    revision = db.query(Revision).filter(Revision.id == revision_id).first()
    if not revision:
        raise HTTPException(status_code=404, detail="Revision not found")
    
    return revision


@router.post("/resumes/{resume_id}/restore/{revision_id}")
def restore_revision(resume_id: int, revision_id: int, db: Session = Depends(get_db)):
    """Restore a resume to a previous revision"""
    
    # Get resume
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    # Get revision
    revision = db.query(Revision).filter(
        Revision.id == revision_id,
        Revision.resume_id == resume_id
    ).first()
    if not revision:
        raise HTTPException(status_code=404, detail="Revision not found")
    
    # Restore data
    resume_data = revision.resume_data
    for key, value in resume_data.items():
        if hasattr(resume, key):
            setattr(resume, key, value)
    
    db.commit()
    db.refresh(resume)
    
    # Create new revision for the restore
    from ...api.routes.resumes import create_revision
    create_revision(db, resume, f"Restored to version {revision.version_number}")
    
    return {"message": f"Resume restored to version {revision.version_number}"}
