// ===================================
// Application State
// ===================================
let resumeData = {
    personal: {},
    education: [],
    experience: [],
    projects: [],
    achievements: [],
    skills: {}
};

let currentTemplate = 'modern';
let itemCounters = {
    education: 1,
    experience: 1,
    projects: 1,
    achievements: 1
};

// ===================================
// Content Enhancement Engine
// ===================================
const contentEnhancer = {
    actionVerbs: [
        'Spearheaded', 'Orchestrated', 'Pioneered', 'Architected', 'Championed',
        'Engineered', 'Optimized', 'Streamlined', 'Transformed', 'Accelerated',
        'Delivered', 'Executed', 'Implemented', 'Launched', 'Developed',
        'Established', 'Cultivated', 'Drove', 'Led', 'Managed'
    ],

    weakToStrong: {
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
    },

    impactWords: [
        'significantly', 'substantially', 'dramatically', 'measurably',
        'consistently', 'successfully', 'effectively', 'efficiently'
    ],

    enhance(text) {
        if (!text) return text;

        let enhanced = text;

        // Replace weak verbs with strong ones
        Object.keys(this.weakToStrong).forEach(weak => {
            const strong = this.weakToStrong[weak];
            const regex = new RegExp(`\\b${weak}\\b`, 'gi');
            enhanced = enhanced.replace(regex, strong);
        });

        // Capitalize first letter of sentences
        enhanced = enhanced.replace(/(^\w|\.\s+\w)/gm, letter => letter.toUpperCase());

        return enhanced;
    },

    enhanceResume(data) {
        const enhanced = JSON.parse(JSON.stringify(data));

        // Enhance summary
        if (enhanced.personal.summary) {
            enhanced.personal.summary = this.enhance(enhanced.personal.summary);
        }

        // Enhance experience descriptions
        enhanced.experience.forEach(exp => {
            if (exp.description) {
                exp.description = this.enhance(exp.description);
            }
        });

        // Enhance project descriptions
        enhanced.projects.forEach(proj => {
            if (proj.description) {
                proj.description = this.enhance(proj.description);
            }
        });

        // Enhance achievement descriptions
        enhanced.achievements.forEach(ach => {
            if (ach.description) {
                ach.description = this.enhance(ach.description);
            }
        });

        // Enhance education achievements
        enhanced.education.forEach(edu => {
            if (edu.achievements) {
                edu.achievements = this.enhance(edu.achievements);
            }
        });

        return enhanced;
    }
};

// ===================================
// DOM Elements
// ===================================
const elements = {
    form: document.getElementById('resume-form'),
    formView: document.getElementById('form-view'),
    previewView: document.getElementById('preview-view'),
    resumePreview: document.getElementById('resume-preview'),
    navBtns: document.querySelectorAll('.nav-btn'),
    templateCards: document.querySelectorAll('.template-card'),
    clearFormBtn: document.getElementById('clearForm'),
    enhanceContentBtn: document.getElementById('enhanceContent'),
    downloadPDFBtn: document.getElementById('downloadPDF'),
    addBtns: document.querySelectorAll('.add-btn')
};

// ===================================
// Navigation
// ===================================
elements.navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const view = btn.dataset.view;

        // Update active nav button
        elements.navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show corresponding view
        if (view === 'form') {
            elements.formView.classList.add('active');
            elements.previewView.classList.remove('active');
        } else {
            elements.formView.classList.remove('active');
            elements.previewView.classList.add('active');
        }
    });
});

// ===================================
// Template Selection
// ===================================
elements.templateCards.forEach(card => {
    card.addEventListener('click', () => {
        elements.templateCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        currentTemplate = card.dataset.template;

        // Re-render resume with new template
        if (resumeData.personal.fullName) {
            renderResume(resumeData);
        }
    });
});

// ===================================
// Dynamic Form Items
// ===================================
elements.addBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const section = btn.dataset.section;
        addFormItem(section);
    });
});

function addFormItem(section) {
    const container = document.getElementById(`${section}-container`);
    const index = itemCounters[section]++;

    let template = '';

    switch (section) {
        case 'education':
            template = `
                <div class="dynamic-item" data-index="${index}">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Degree *</label>
                            <input type="text" name="education[${index}][degree]" required placeholder="Bachelor of Science">
                        </div>
                        <div class="form-group">
                            <label>Field of Study *</label>
                            <input type="text" name="education[${index}][field]" required placeholder="Computer Science">
                        </div>
                        <div class="form-group">
                            <label>Institution *</label>
                            <input type="text" name="education[${index}][institution]" required placeholder="University Name">
                        </div>
                        <div class="form-group">
                            <label>Year</label>
                            <input type="text" name="education[${index}][year]" placeholder="2018 - 2022">
                        </div>
                        <div class="form-group">
                            <label>GPA/Grade</label>
                            <input type="text" name="education[${index}][gpa]" placeholder="3.8/4.0">
                        </div>
                    </div>
                    <div class="form-group full-width">
                        <label>Achievements/Honors</label>
                        <textarea name="education[${index}][achievements]" rows="2" placeholder="Dean's List, Honors, Awards..."></textarea>
                    </div>
                </div>
            `;
            break;

        case 'experience':
            template = `
                <div class="dynamic-item" data-index="${index}">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Job Title *</label>
                            <input type="text" name="experience[${index}][title]" required placeholder="Software Engineer">
                        </div>
                        <div class="form-group">
                            <label>Company *</label>
                            <input type="text" name="experience[${index}][company]" required placeholder="Tech Corp">
                        </div>
                        <div class="form-group">
                            <label>Location</label>
                            <input type="text" name="experience[${index}][location]" placeholder="San Francisco, CA">
                        </div>
                        <div class="form-group">
                            <label>Duration</label>
                            <input type="text" name="experience[${index}][duration]" placeholder="Jan 2022 - Present">
                        </div>
                    </div>
                    <div class="form-group full-width">
                        <label>Responsibilities & Achievements</label>
                        <textarea name="experience[${index}][description]" rows="4" placeholder="• Led development of key features&#10;• Improved system performance&#10;• Collaborated with cross-functional teams"></textarea>
                    </div>
                </div>
            `;
            break;

        case 'projects':
            template = `
                <div class="dynamic-item" data-index="${index}">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Project Name *</label>
                            <input type="text" name="projects[${index}][name]" placeholder="E-commerce Platform">
                        </div>
                        <div class="form-group">
                            <label>Technologies</label>
                            <input type="text" name="projects[${index}][technologies]" placeholder="React, Node.js, MongoDB">
                        </div>
                        <div class="form-group">
                            <label>Project Link</label>
                            <input type="url" name="projects[${index}][link]" placeholder="github.com/username/project">
                        </div>
                        <div class="form-group">
                            <label>Duration</label>
                            <input type="text" name="projects[${index}][duration]" placeholder="3 months">
                        </div>
                    </div>
                    <div class="form-group full-width">
                        <label>Description</label>
                        <textarea name="projects[${index}][description]" rows="3" placeholder="Describe your project, your role, and the impact..."></textarea>
                    </div>
                </div>
            `;
            break;

        case 'achievements':
            template = `
                <div class="dynamic-item" data-index="${index}">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Achievement Title</label>
                            <input type="text" name="achievements[${index}][title]" placeholder="Employee of the Year">
                        </div>
                        <div class="form-group">
                            <label>Issuer/Organization</label>
                            <input type="text" name="achievements[${index}][issuer]" placeholder="Company Name">
                        </div>
                        <div class="form-group">
                            <label>Year</label>
                            <input type="text" name="achievements[${index}][year]" placeholder="2023">
                        </div>
                    </div>
                    <div class="form-group full-width">
                        <label>Description</label>
                        <textarea name="achievements[${index}][description]" rows="2" placeholder="Brief description of the achievement..."></textarea>
                    </div>
                </div>
            `;
            break;
    }

    container.insertAdjacentHTML('beforeend', template);
}

// ===================================
// Form Handling
// ===================================
elements.form.addEventListener('submit', (e) => {
    e.preventDefault();
    collectFormData();
    renderResume(resumeData);

    // Switch to preview view
    elements.navBtns.forEach(b => b.classList.remove('active'));
    elements.navBtns[1].classList.add('active');
    elements.formView.classList.remove('active');
    elements.previewView.classList.add('active');

    // Save to localStorage
    saveToLocalStorage();
});

function collectFormData() {
    const formData = new FormData(elements.form);

    // Personal Information
    resumeData.personal = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        location: formData.get('location'),
        linkedin: formData.get('linkedin'),
        website: formData.get('website'),
        summary: formData.get('summary')
    };

    // Skills
    resumeData.skills = {
        technical: formData.get('technicalSkills'),
        soft: formData.get('softSkills')
    };

    // Education
    resumeData.education = [];
    document.querySelectorAll('#education-container .dynamic-item').forEach((item, index) => {
        const edu = {
            degree: formData.get(`education[${item.dataset.index}][degree]`),
            field: formData.get(`education[${item.dataset.index}][field]`),
            institution: formData.get(`education[${item.dataset.index}][institution]`),
            year: formData.get(`education[${item.dataset.index}][year]`),
            gpa: formData.get(`education[${item.dataset.index}][gpa]`),
            achievements: formData.get(`education[${item.dataset.index}][achievements]`)
        };
        if (edu.degree || edu.institution) {
            resumeData.education.push(edu);
        }
    });

    // Experience
    resumeData.experience = [];
    document.querySelectorAll('#experience-container .dynamic-item').forEach((item, index) => {
        const exp = {
            title: formData.get(`experience[${item.dataset.index}][title]`),
            company: formData.get(`experience[${item.dataset.index}][company]`),
            location: formData.get(`experience[${item.dataset.index}][location]`),
            duration: formData.get(`experience[${item.dataset.index}][duration]`),
            description: formData.get(`experience[${item.dataset.index}][description]`)
        };
        if (exp.title || exp.company) {
            resumeData.experience.push(exp);
        }
    });

    // Projects
    resumeData.projects = [];
    document.querySelectorAll('#projects-container .dynamic-item').forEach((item, index) => {
        const proj = {
            name: formData.get(`projects[${item.dataset.index}][name]`),
            technologies: formData.get(`projects[${item.dataset.index}][technologies]`),
            link: formData.get(`projects[${item.dataset.index}][link]`),
            duration: formData.get(`projects[${item.dataset.index}][duration]`),
            description: formData.get(`projects[${item.dataset.index}][description]`)
        };
        if (proj.name) {
            resumeData.projects.push(proj);
        }
    });

    // Achievements
    resumeData.achievements = [];
    document.querySelectorAll('#achievements-container .dynamic-item').forEach((item, index) => {
        const ach = {
            title: formData.get(`achievements[${item.dataset.index}][title]`),
            issuer: formData.get(`achievements[${item.dataset.index}][issuer]`),
            year: formData.get(`achievements[${item.dataset.index}][year]`),
            description: formData.get(`achievements[${item.dataset.index}][description]`)
        };
        if (ach.title) {
            resumeData.achievements.push(ach);
        }
    });
}

// ===================================
// Resume Rendering
// ===================================
function renderResume(data) {
    const template = getTemplateHTML(data, currentTemplate);
    elements.resumePreview.innerHTML = template;
}

function getTemplateHTML(data, template) {
    const p = data.personal;

    let html = `<div class="resume ${template}">`;

    // Header
    html += `
        <div class="resume-header">
            <h1 class="resume-name">${p.fullName || 'Your Name'}</h1>
            <div class="resume-contact">
                ${p.email ? `<div class="resume-contact-item"><i class="fas fa-envelope"></i> ${p.email}</div>` : ''}
                ${p.phone ? `<div class="resume-contact-item"><i class="fas fa-phone"></i> ${p.phone}</div>` : ''}
                ${p.location ? `<div class="resume-contact-item"><i class="fas fa-map-marker-alt"></i> ${p.location}</div>` : ''}
                ${p.linkedin ? `<div class="resume-contact-item"><i class="fab fa-linkedin"></i> ${p.linkedin}</div>` : ''}
                ${p.website ? `<div class="resume-contact-item"><i class="fas fa-globe"></i> ${p.website}</div>` : ''}
            </div>
        </div>
    `;

    // Summary
    if (p.summary) {
        html += `
            <div class="resume-summary">
                ${p.summary}
            </div>
        `;
    }

    // Experience
    if (data.experience.length > 0) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">Professional Experience</h2>
                ${data.experience.map(exp => `
                    <div class="resume-item">
                        <div class="item-header">
                            <div>
                                <div class="item-title">${exp.title}</div>
                                <div class="item-subtitle">${exp.company}${exp.location ? ` • ${exp.location}` : ''}</div>
                            </div>
                            ${exp.duration ? `<div class="item-meta">${exp.duration}</div>` : ''}
                        </div>
                        ${exp.description ? `<div class="item-description">${exp.description}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Education
    if (data.education.length > 0) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">Education</h2>
                ${data.education.map(edu => `
                    <div class="resume-item">
                        <div class="item-header">
                            <div>
                                <div class="item-title">${edu.degree}${edu.field ? ` in ${edu.field}` : ''}</div>
                                <div class="item-subtitle">${edu.institution}</div>
                            </div>
                            <div class="item-meta">
                                ${edu.year || ''}${edu.gpa ? ` • GPA: ${edu.gpa}` : ''}
                            </div>
                        </div>
                        ${edu.achievements ? `<div class="item-description">${edu.achievements}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Projects
    if (data.projects.length > 0) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">Projects</h2>
                ${data.projects.map(proj => `
                    <div class="resume-item">
                        <div class="item-header">
                            <div>
                                <div class="item-title">${proj.name}</div>
                                ${proj.technologies ? `<div class="item-subtitle">${proj.technologies}</div>` : ''}
                            </div>
                            <div class="item-meta">
                                ${proj.duration || ''}
                                ${proj.link ? ` • <a href="${proj.link}" target="_blank" style="color: inherit;">Link</a>` : ''}
                            </div>
                        </div>
                        ${proj.description ? `<div class="item-description">${proj.description}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Achievements
    if (data.achievements.length > 0) {
        html += `
            <div class="resume-section">
                <h2 class="resume-section-title">Achievements & Awards</h2>
                ${data.achievements.map(ach => `
                    <div class="resume-item">
                        <div class="item-header">
                            <div>
                                <div class="item-title">${ach.title}</div>
                                ${ach.issuer ? `<div class="item-subtitle">${ach.issuer}</div>` : ''}
                            </div>
                            ${ach.year ? `<div class="item-meta">${ach.year}</div>` : ''}
                        </div>
                        ${ach.description ? `<div class="item-description">${ach.description}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Skills
    if (data.skills.technical || data.skills.soft) {
        html += `<div class="resume-section">`;

        if (data.skills.technical) {
            const techSkills = data.skills.technical.split(',').map(s => s.trim()).filter(s => s);
            html += `
                <h2 class="resume-section-title">Technical Skills</h2>
                <div class="skills-grid">
                    ${techSkills.map(skill => `<div class="skill-item">${skill}</div>`).join('')}
                </div>
            `;
        }

        if (data.skills.soft) {
            const softSkills = data.skills.soft.split(',').map(s => s.trim()).filter(s => s);
            html += `
                <h2 class="resume-section-title" style="margin-top: 1.5rem;">Soft Skills</h2>
                <div class="skills-grid">
                    ${softSkills.map(skill => `<div class="skill-item">${skill}</div>`).join('')}
                </div>
            `;
        }

        html += `</div>`;
    }

    html += `</div>`;

    return html;
}

// ===================================
// Content Enhancement
// ===================================
elements.enhanceContentBtn.addEventListener('click', () => {
    if (!resumeData.personal.fullName) {
        alert('Please generate a resume first!');
        return;
    }

    const enhanced = contentEnhancer.enhanceResume(resumeData);
    resumeData = enhanced;
    renderResume(resumeData);
    saveToLocalStorage();

    // Show feedback
    const btn = elements.enhanceContentBtn;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Content Enhanced!';
    btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
});

// ===================================
// PDF Export
// ===================================
elements.downloadPDFBtn.addEventListener('click', () => {
    if (!resumeData.personal.fullName) {
        alert('Please generate a resume first!');
        return;
    }

    const resumeElement = elements.resumePreview.querySelector('.resume');
    const fileName = `${resumeData.personal.fullName.replace(/\s+/g, '_')}_Resume_${currentTemplate}.pdf`;

    const opt = {
        margin: 0,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // Show loading state
    const btn = elements.downloadPDFBtn;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
    btn.disabled = true;

    html2pdf().set(opt).from(resumeElement).save().then(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 2000);
    });
});

// ===================================
// Clear Form
// ===================================
elements.clearFormBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all form data?')) {
        elements.form.reset();
        resumeData = {
            personal: {},
            education: [],
            experience: [],
            projects: [],
            achievements: [],
            skills: {}
        };
        elements.resumePreview.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-file-alt"></i>
                <h3>No Resume Yet</h3>
                <p>Fill out the form to generate your resume</p>
            </div>
        `;
        localStorage.removeItem('resumeData');
    }
});

// ===================================
// Local Storage
// ===================================
function saveToLocalStorage() {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
    localStorage.setItem('currentTemplate', currentTemplate);
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('resumeData');
    const savedTemplate = localStorage.getItem('currentTemplate');

    if (saved) {
        resumeData = JSON.parse(saved);
        populateForm(resumeData);
        renderResume(resumeData);
    }

    if (savedTemplate) {
        currentTemplate = savedTemplate;
        elements.templateCards.forEach(card => {
            if (card.dataset.template === savedTemplate) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
    }
}

function populateForm(data) {
    // Populate personal info
    if (data.personal) {
        Object.keys(data.personal).forEach(key => {
            const input = document.getElementById(key);
            if (input && data.personal[key]) {
                input.value = data.personal[key];
            }
        });
    }

    // Populate skills
    if (data.skills) {
        if (data.skills.technical) {
            document.getElementById('technicalSkills').value = data.skills.technical;
        }
        if (data.skills.soft) {
            document.getElementById('softSkills').value = data.skills.soft;
        }
    }
}

// ===================================
// Initialize App
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
});

// Auto-save form data periodically
setInterval(() => {
    if (resumeData.personal.fullName) {
        saveToLocalStorage();
    }
}, 30000); // Save every 30 seconds
