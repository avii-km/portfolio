from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum
from ..database import Base


class CommentStatus(str, enum.Enum):
    """Comment status enumeration"""
    PENDING = "pending"
    APPLIED = "applied"
    DISMISSED = "dismissed"


class Comment(Base):
    """Comment model for resume feedback"""
    
    __tablename__ = "comments"
    
    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False)
    
    # Comment details
    section_type = Column(String(50))  # e.g., "experience", "education", "general"
    section_index = Column(Integer, nullable=True)  # For array items
    comment_text = Column(Text, nullable=False)
    
    # Status
    status = Column(Enum(CommentStatus), default=CommentStatus.PENDING)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    resume = relationship("Resume", back_populates="comments")
