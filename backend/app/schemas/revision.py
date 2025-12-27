from pydantic import BaseModel
from typing import Dict, Any, Optional
from datetime import datetime


class RevisionResponse(BaseModel):
    """Schema for revision response"""
    id: int
    resume_id: int
    version_number: int
    resume_data: Dict[str, Any]
    comment_ids: Optional[str] = None
    change_description: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True
