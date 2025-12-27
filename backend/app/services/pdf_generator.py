from io import BytesIO
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.lib.colors import HexColor


def generate_resume_pdf(resume_data: dict, template: str = "modern") -> BytesIO:
    """
    Generate a PDF resume using ReportLab
    """
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter,
                           rightMargin=72, leftMargin=72,
                           topMargin=72, bottomMargin=18)
    
    # Container for the 'Flowable' objects
    elements = []
    
    # Define styles
    styles = getSampleStyleSheet()
    
    # Custom styles based on template
    if template == "modern":
        title_color = HexColor("#667eea")
        heading_color = HexColor("#764ba2")
    elif template == "creative":
        title_color = HexColor("#ec4899")
        heading_color = HexColor("#f43f5e")
    elif template == "tech":
        title_color = HexColor("#10b981")
        heading_color = HexColor("#059669")
    elif template == "executive":
        title_color = HexColor("#f59e0b")
        heading_color = HexColor("#d97706")
    elif template == "minimalist":
        title_color = HexColor("#6b7280")
        heading_color = HexColor("#4b5563")
    else:  # bold
        title_color = HexColor("#8b5cf6")
        heading_color = HexColor("#7c3aed")
    
    # Title style
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=title_color,
        spaceAfter=12,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    # Heading style
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=heading_color,
        spaceAfter=6,
        spaceBefore=12,
        fontName='Helvetica-Bold'
    )
    
    # Normal style
    normal_style = styles['Normal']
    
    # Contact style
    contact_style = ParagraphStyle(
        'Contact',
        parent=styles['Normal'],
        fontSize=10,
        alignment=TA_CENTER,
        spaceAfter=20
    )
    
    # Add name
    elements.append(Paragraph(resume_data.get('full_name', 'Resume'), title_style))
    
    # Add contact info
    contact_parts = []
    if resume_data.get('email'):
        contact_parts.append(resume_data['email'])
    if resume_data.get('phone'):
        contact_parts.append(resume_data['phone'])
    if resume_data.get('location'):
        contact_parts.append(resume_data['location'])
    
    if contact_parts:
        elements.append(Paragraph(' | '.join(contact_parts), contact_style))
    
    # Add links
    link_parts = []
    if resume_data.get('linkedin'):
        link_parts.append(f"LinkedIn: {resume_data['linkedin']}")
    if resume_data.get('website'):
        link_parts.append(f"Website: {resume_data['website']}")
    
    if link_parts:
        elements.append(Paragraph(' | '.join(link_parts), contact_style))
    
    # Add summary
    if resume_data.get('summary'):
        elements.append(Paragraph("Professional Summary", heading_style))
        elements.append(Paragraph(resume_data['summary'], normal_style))
        elements.append(Spacer(1, 12))
    
    # Add education
    if resume_data.get('education'):
        elements.append(Paragraph("Education", heading_style))
        for edu in resume_data['education']:
            if isinstance(edu, dict):
                degree_text = f"<b>{edu.get('degree', '')} in {edu.get('field', '')}</b>"
                elements.append(Paragraph(degree_text, normal_style))
                elements.append(Paragraph(f"{edu.get('institution', '')} - {edu.get('year', '')}", normal_style))
                if edu.get('gpa'):
                    elements.append(Paragraph(f"GPA: {edu['gpa']}", normal_style))
                if edu.get('achievements'):
                    elements.append(Paragraph(edu['achievements'], normal_style))
                elements.append(Spacer(1, 6))
    
    # Add experience
    if resume_data.get('experience'):
        elements.append(Paragraph("Professional Experience", heading_style))
        for exp in resume_data['experience']:
            if isinstance(exp, dict):
                title_text = f"<b>{exp.get('title', '')}</b>"
                elements.append(Paragraph(title_text, normal_style))
                company_text = f"{exp.get('company', '')} - {exp.get('location', '')} ({exp.get('duration', '')})"
                elements.append(Paragraph(company_text, normal_style))
                if exp.get('description'):
                    elements.append(Paragraph(exp['description'], normal_style))
                elements.append(Spacer(1, 6))
    
    # Add projects
    if resume_data.get('projects'):
        elements.append(Paragraph("Projects", heading_style))
        for proj in resume_data['projects']:
            if isinstance(proj, dict):
                proj_text = f"<b>{proj.get('name', '')}</b>"
                elements.append(Paragraph(proj_text, normal_style))
                if proj.get('technologies'):
                    elements.append(Paragraph(f"Technologies: {proj['technologies']}", normal_style))
                if proj.get('description'):
                    elements.append(Paragraph(proj['description'], normal_style))
                if proj.get('link'):
                    elements.append(Paragraph(f"Link: {proj['link']}", normal_style))
                elements.append(Spacer(1, 6))
    
    # Add skills
    if resume_data.get('technical_skills'):
        elements.append(Paragraph("Technical Skills", heading_style))
        elements.append(Paragraph(resume_data['technical_skills'], normal_style))
        elements.append(Spacer(1, 6))
    
    if resume_data.get('soft_skills'):
        elements.append(Paragraph("Soft Skills", heading_style))
        elements.append(Paragraph(resume_data['soft_skills'], normal_style))
        elements.append(Spacer(1, 6))
    
    # Build PDF
    doc.build(elements)
    
    # Get the value of the BytesIO buffer and return it
    buffer.seek(0)
    return buffer
