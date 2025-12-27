from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import datetime


class EducationItem(BaseModel):
    """Education entry schema"""
    degree: str
    field: str
    institution: str
    year: Optional[str] = None
    gpa: Optional[str] = None
    achievements: Optional[str] = None


class ExperienceItem(BaseModel):
    """Experience entry schema"""
    title: str
    company: str
    location: Optional[str] = None
    duration: Optional[str] = None
    description: Optional[str] = None


class ProjectItem(BaseModel):
    """Project entry schema"""
    name: str
    technologies: Optional[str] = None
    link: Optional[str] = None
    duration: Optional[str] = None
    description: Optional[str] = None


class AchievementItem(BaseModel):
    """Achievement entry schema"""
    title: str
    issuer: Optional[str] = None
    year: Optional[str] = None
    description: Optional[str] = None


class ResumeBase(BaseModel):
    """Base resume schema"""
    full_name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=50)
    location: Optional[str] = Field(None, max_length=255)
    linkedin: Optional[str] = Field(None, max_length=255)
    website: Optional[str] = Field(None, max_length=255)
    summary: Optional[str] = None
    
    education: List[EducationItem] = Field(default_factory=list)
    experience: List[ExperienceItem] = Field(default_factory=list)
    projects: List[ProjectItem] = Field(default_factory=list)
    achievements: List[AchievementItem] = Field(default_factory=list)
    
    technical_skills: Optional[str] = None
    soft_skills: Optional[str] = None
    
    template: str = Field(default="modern", pattern="^(modern|creative|tech|executive|minimalist|bold)$")


class ResumeCreate(ResumeBase):
    """Schema for creating a resume"""
    pass


class ResumeUpdate(BaseModel):
    """Schema for updating a resume"""
    full_name: Optional[str] = Field(None, min_length=1, max_length=255)
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=50)
    location: Optional[str] = Field(None, max_length=255)
    linkedin: Optional[str] = Field(None, max_length=255)
    website: Optional[str] = Field(None, max_length=255)
    summary: Optional[str] = None
    
    education: Optional[List[EducationItem]] = None
    experience: Optional[List[ExperienceItem]] = None
    projects: Optional[List[ProjectItem]] = None
    achievements: Optional[List[AchievementItem]] = None
    
    technical_skills: Optional[str] = None
    soft_skills: Optional[str] = None
    
    template: Optional[str] = Field(None, pattern="^(modern|creative|tech|executive|minimalist|bold)$")


class ResumeResponse(ResumeBase):
    """Schema for resume response"""
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True
