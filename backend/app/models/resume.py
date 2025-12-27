from sqlalchemy import Column, Integer, String, Text, DateTime, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base


class Resume(Base):
    """Resume model for storing resume data"""
    
    __tablename__ = "resumes"
    
    id = Column(Integer, primary_key=True, index=True)
    
    # Personal Information
    full_name = Column(String(255), nullable=False, index=True)
    email = Column(String(255), nullable=False)
    phone = Column(String(50))
    location = Column(String(255))
    linkedin = Column(String(255))
    website = Column(String(255))
    summary = Column(Text)
    
    # Resume Sections (stored as JSON)
    education = Column(JSON, default=list)
    experience = Column(JSON, default=list)
    projects = Column(JSON, default=list)
    achievements = Column(JSON, default=list)
    
    # Skills
    technical_skills = Column(Text)
    soft_skills = Column(Text)
    
    # Template Selection
    template = Column(String(50), default="modern")
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    comments = relationship("Comment", back_populates="resume", cascade="all, delete-orphan")
    revisions = relationship("Revision", back_populates="resume", cascade="all, delete-orphan")
