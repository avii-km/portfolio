"""
Revision Service
Handles applying comments to resumes and creating revisions
"""
from sqlalchemy.orm import Session
from ..models.comment import Comment
from ..models.resume import Resume
from ..models.revision import Revision
from .content_enhancer import ContentEnhancer


def apply_comment_revision(db: Session, comment: Comment):
    """
    Apply a comment's suggestion to the resume
    
    This is a simplified version - in a production app, you might want to:
    1. Use AI to interpret the comment and make intelligent changes
    2. Present suggested changes to the user before applying
    3. Allow partial application of suggestions
    """
    resume = db.query(Resume).filter(Resume.id == comment.resume_id).first()
    if not resume:
        return
    
    # Get the section being commented on
    section_type = comment.section_type
    section_index = comment.section_index
    
    if not section_type:
        # General comment - enhance entire resume
        from .content_enhancer import enhance_resume_content
        enhanced_data = enhance_resume_content(resume)
        for key, value in enhanced_data.items():
            setattr(resume, key, value)
    
    elif section_type in ['experience', 'education', 'projects', 'achievements']:
        # Section-specific comment
        section_data = getattr(resume, section_type, [])
        
        if section_index is not None and 0 <= section_index < len(section_data):
            # Enhance specific item
            item = section_data[section_index]
            
            # Determine which field to enhance
            description_field = 'description' if section_type in ['experience', 'projects', 'achievements'] else 'achievements'
            
            if description_field in item and item[description_field]:
                item[description_field] = ContentEnhancer.enhance_text(item[description_field])
                section_data[section_index] = item
                setattr(resume, section_type, section_data)
        else:
            # Enhance entire section
            description_field = 'description' if section_type in ['experience', 'projects', 'achievements'] else 'achievements'
            enhanced_items = ContentEnhancer.enhance_list_items(section_data, description_field)
            setattr(resume, section_type, enhanced_items)
    
    elif section_type == 'summary':
        # Enhance summary
        if resume.summary:
            resume.summary = ContentEnhancer.enhance_text(resume.summary)
    
    # Commit changes
    db.commit()
    
    # Create revision
    from ..api.routes.resumes import create_revision
    create_revision(
        db, 
        resume, 
        f"Applied comment: {comment.comment_text[:50]}..."
    )
