from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ...models.comment import Comment
from ...models.resume import Resume
from ...schemas.comment import CommentCreate, CommentUpdate, CommentResponse
from ...api.deps import get_db


router = APIRouter()


@router.post("/resumes/{resume_id}/comments", response_model=CommentResponse, status_code=status.HTTP_201_CREATED)
def create_comment(resume_id: int, comment: CommentCreate, db: Session = Depends(get_db)):
    """Create a new comment for a resume"""
    
    # Verify resume exists
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    db_comment = Comment(
        resume_id=resume_id,
        section_type=comment.section_type,
        section_index=comment.section_index,
        comment_text=comment.comment_text
    )
    
    db.add(db_comment)
    db.commit()
    db.refresh(db_comment)
    
    return db_comment


@router.get("/resumes/{resume_id}/comments", response_model=List[CommentResponse])
def get_resume_comments(resume_id: int, db: Session = Depends(get_db)):
    """Get all comments for a resume"""
    
    # Verify resume exists
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    comments = db.query(Comment).filter(Comment.resume_id == resume_id).all()
    return comments


@router.put("/comments/{comment_id}", response_model=CommentResponse)
def update_comment(comment_id: int, comment_update: CommentUpdate, db: Session = Depends(get_db)):
    """Update a comment"""
    
    db_comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not db_comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    
    update_data = comment_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_comment, key, value)
    
    db.commit()
    db.refresh(db_comment)
    
    return db_comment


@router.delete("/comments/{comment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_comment(comment_id: int, db: Session = Depends(get_db)):
    """Delete a comment"""
    
    db_comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not db_comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    
    db.delete(db_comment)
    db.commit()
    return None


@router.post("/comments/{comment_id}/apply", response_model=CommentResponse)
def apply_comment(comment_id: int, db: Session = Depends(get_db)):
    """Mark a comment as applied and trigger revision"""
    from ...services.revision_service import apply_comment_revision
    from ...models.comment import CommentStatus
    
    db_comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not db_comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    
    # Apply the comment suggestion
    apply_comment_revision(db, db_comment)
    
    # Update comment status
    db_comment.status = CommentStatus.APPLIED
    db.commit()
    db.refresh(db_comment)
    
    return db_comment
