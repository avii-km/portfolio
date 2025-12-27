from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base


class Revision(Base):
    """Revision model for tracking resume versions"""
    
    __tablename__ = "revisions"
    
    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False)
    
    # Version tracking
    version_number = Column(Integer, nullable=False)
    
    # Snapshot of resume data at this revision
    resume_data = Column(JSON, nullable=False)
    
    # Comments that triggered this revision (comma-separated IDs)
    comment_ids = Column(String(255))
    
    # Description of changes
    change_description = Column(String(500))
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    resume = relationship("Resume", back_populates="revisions")
