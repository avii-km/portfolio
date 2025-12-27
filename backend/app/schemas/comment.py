from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from ..models.comment import CommentStatus


class CommentBase(BaseModel):
    """Base comment schema"""
    section_type: Optional[str] = Field(None, max_length=50)
    section_index: Optional[int] = None
    comment_text: str = Field(..., min_length=1)


class CommentCreate(CommentBase):
    """Schema for creating a comment"""
    pass


class CommentUpdate(BaseModel):
    """Schema for updating a comment"""
    comment_text: Optional[str] = Field(None, min_length=1)
    status: Optional[CommentStatus] = None


class CommentResponse(CommentBase):
    """Schema for comment response"""
    id: int
    resume_id: int
    status: CommentStatus
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True
