"""
Content Enhancement Service
Ported from the original JavaScript content enhancer
"""
import re
from typing import Dict, Any, List


class ContentEnhancer:
    """Content enhancement engine for resume text"""
    
    ACTION_VERBS = [
        'Spearheaded', 'Orchestrated', 'Pioneered', 'Architected', 'Championed',
        'Engineered', 'Optimized', 'Streamlined', 'Transformed', 'Accelerated',
        'Delivered', 'Executed', 'Implemented', 'Launched', 'Developed',
        'Established', 'Cultivated', 'Drove', 'Led', 'Managed'
    ]
    
    WEAK_TO_STRONG = {
        'worked on': 'spearheaded',
        'responsible for': 'orchestrated',
        'helped': 'contributed to',
        'did': 'executed',
        'made': 'engineered',
        'created': 'architected',
        'improved': 'optimized',
        'changed': 'transformed',
        'handled': 'managed',
        'used': 'leveraged',
        'worked with': 'collaborated with',
        'was part of': 'contributed to',
        'assisted': 'supported',
        'tried': 'endeavored to',
        'got': 'achieved'
    }
    
    IMPACT_WORDS = [
        'significantly', 'substantially', 'dramatically', 'measurably',
        'consistently', 'successfully', 'effectively', 'efficiently'
    ]
    
    @classmethod
    def enhance_text(cls, text: str) -> str:
        """Enhance a single text field"""
        if not text:
            return text
        
        enhanced = text
        
        # Replace weak verbs with strong ones
        for weak, strong in cls.WEAK_TO_STRONG.items():
            pattern = re.compile(r'\b' + re.escape(weak) + r'\b', re.IGNORECASE)
            enhanced = pattern.sub(strong, enhanced)
        
        # Capitalize first letter of sentences
        enhanced = re.sub(r'(^\w|\.\s+\w)', lambda m: m.group(0).upper(), enhanced, flags=re.MULTILINE)
        
        return enhanced
    
    @classmethod
    def enhance_list_items(cls, items: List[Dict[str, Any]], description_field: str) -> List[Dict[str, Any]]:
        """Enhance description fields in a list of items"""
        enhanced_items = []
        for item in items:
            enhanced_item = item.copy()
            if description_field in enhanced_item and enhanced_item[description_field]:
                enhanced_item[description_field] = cls.enhance_text(enhanced_item[description_field])
            # Also enhance achievements field if present
            if 'achievements' in enhanced_item and enhanced_item['achievements']:
                enhanced_item['achievements'] = cls.enhance_text(enhanced_item['achievements'])
            enhanced_items.append(enhanced_item)
        return enhanced_items


def enhance_resume_content(resume) -> Dict[str, Any]:
    """
    Enhance all text content in a resume
    
    Args:
        resume: Resume model instance
        
    Returns:
        Dictionary of enhanced fields
    """
    enhancer = ContentEnhancer()
    enhanced_data = {}
    
    # Enhance summary
    if resume.summary:
        enhanced_data['summary'] = enhancer.enhance_text(resume.summary)
    
    # Enhance experience descriptions
    if resume.experience:
        enhanced_data['experience'] = enhancer.enhance_list_items(
            resume.experience, 'description'
        )
    
    # Enhance project descriptions
    if resume.projects:
        enhanced_data['projects'] = enhancer.enhance_list_items(
            resume.projects, 'description'
        )
    
    # Enhance achievement descriptions
    if resume.achievements:
        enhanced_data['achievements'] = enhancer.enhance_list_items(
            resume.achievements, 'description'
        )
    
    # Enhance education achievements
    if resume.education:
        enhanced_data['education'] = enhancer.enhance_list_items(
            resume.education, 'achievements'
        )
    
    return enhanced_data
