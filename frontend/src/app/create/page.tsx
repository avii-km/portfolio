'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ResumeData, TemplateType } from '@/lib/types';
import { resumeApi } from '@/lib/apiService';

const templates: TemplateType[] = ['modern', 'creative', 'tech', 'executive', 'minimalist', 'bold'];

export default function CreateResumePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [formData, setFormData] = useState<Partial<ResumeData>>({
        full_name: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        website: '',
        summary: '',
        education: [{ degree: '', field: '', institution: '', year: '', gpa: '', achievements: '' }],
        experience: [{ title: '', company: '', location: '', duration: '', description: '' }],
        projects: [{ name: '', technologies: '', link: '', duration: '', description: '' }],
        achievements: [{ title: '', issuer: '', year: '', description: '' }],
        technical_skills: '',
        soft_skills: '',
        template: 'modern',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setProgress(0);

        try {
            const resumePromises = templates.map(async (template, index) => {
                const resumeWithTemplate = {
                    ...formData,
                    template,
                } as Omit<ResumeData, 'id' | 'created_at' | 'updated_at'>;

                const resume = await resumeApi.create(resumeWithTemplate);
                setProgress(((index + 1) / templates.length) * 100);
                return resume;
            });

            const createdResumes = await Promise.all(resumePromises);
            const resumeIds = createdResumes.map(r => r.id).join(',');
            router.push(`/latest?ids=${resumeIds}`);
        } catch (error) {
            console.error('Error creating resumes:', error);
            alert('Failed to create resumes. Please try again.');
        } finally {
            setLoading(false);
            setProgress(0);
        }
    };

    const updateField = (field: keyof ResumeData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const addEducation = () => {
        setFormData(prev => ({
            ...prev,
            education: [...(prev.education || []), { degree: '', field: '', institution: '', year: '', gpa: '', achievements: '' }]
        }));
    };

    return (
        <div className="page-wrapper">
            {/* Header */}
            <header className="glass-card border-b border-white/10">
                <div className="container py-6">
                    <h1 className="text-2xl font-bold">
                        Create <span className="gradient-text">Resume</span>
                    </h1>
                    <p className="text-sm text-gray-400 mt-1">Fill in your details once, get 6 stunning resume designs!</p>
                </div>
            </header>

            {/* Form */}
            <main className="page-content">
                <div className="container py-12">
                    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
                        {/* Personal Information */}
                        <section className="glass-card p-8 rounded-2xl space-y-6 border border-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold gradient-text">Personal Information</h2>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Full Name *"
                                    required
                                    value={formData.full_name}
                                    onChange={(e) => updateField('full_name', e.target.value)}
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                                />
                                <input
                                    type="email"
                                    placeholder="Email *"
                                    required
                                    value={formData.email}
                                    onChange={(e) => updateField('email', e.target.value)}
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    value={formData.phone}
                                    onChange={(e) => updateField('phone', e.target.value)}
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                                />
                                <input
                                    type="text"
                                    placeholder="Location"
                                    value={formData.location}
                                    onChange={(e) => updateField('location', e.target.value)}
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                                />
                                <input
                                    type="url"
                                    placeholder="LinkedIn"
                                    value={formData.linkedin}
                                    onChange={(e) => updateField('linkedin', e.target.value)}
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                                />
                                <input
                                    type="url"
                                    placeholder="Website/Portfolio"
                                    value={formData.website}
                                    onChange={(e) => updateField('website', e.target.value)}
                                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                                />
                            </div>
                            <textarea
                                placeholder="Professional Summary - Tell us about yourself..."
                                rows={4}
                                value={formData.summary}
                                onChange={(e) => updateField('summary', e.target.value)}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                            />
                        </section>

                        {/* Education */}
                        <section className="glass-card p-8 rounded-2xl space-y-6 border border-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold gradient-text">Education</h2>
                            </div>
                            {formData.education?.map((edu, index) => (
                                <div key={index} className="p-6 bg-white/5 rounded-xl border border-white/10 space-y-3 hover:bg-white/10 transition-all">
                                    <div className="grid md:grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            placeholder="Degree *"
                                            required
                                            value={edu.degree}
                                            onChange={(e) => {
                                                const newEdu = [...(formData.education || [])];
                                                newEdu[index].degree = e.target.value;
                                                updateField('education', newEdu);
                                            }}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 transition-all"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Field of Study *"
                                            required
                                            value={edu.field}
                                            onChange={(e) => {
                                                const newEdu = [...(formData.education || [])];
                                                newEdu[index].field = e.target.value;
                                                updateField('education', newEdu);
                                            }}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 transition-all"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Institution *"
                                            required
                                            value={edu.institution}
                                            onChange={(e) => {
                                                const newEdu = [...(formData.education || [])];
                                                newEdu[index].institution = e.target.value;
                                                updateField('education', newEdu);
                                            }}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 transition-all"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Year (e.g., 2018-2022)"
                                            value={edu.year}
                                            onChange={(e) => {
                                                const newEdu = [...(formData.education || [])];
                                                newEdu[index].year = e.target.value;
                                                updateField('education', newEdu);
                                            }}
                                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 transition-all"
                                        />
                                    </div>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={addEducation}
                                className="w-full py-3 border-2 border-dashed border-white/20 rounded-xl hover:border-purple-500 hover:bg-purple-500/10 transition-all font-semibold"
                            >
                                + Add Education
                            </button>
                        </section>

                        {/* Skills */}
                        <section className="glass-card p-8 rounded-2xl space-y-6 border border-white/10 hover:border-white/20 transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-green-600/20 rounded-xl flex items-center justify-center">
                                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold gradient-text">Skills</h2>
                            </div>
                            <textarea
                                placeholder="Technical Skills (e.g., Python, JavaScript, React, Node.js...)"
                                rows={3}
                                value={formData.technical_skills}
                                onChange={(e) => updateField('technical_skills', e.target.value)}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                            />
                            <textarea
                                placeholder="Soft Skills (e.g., Leadership, Communication, Problem Solving...)"
                                rows={2}
                                value={formData.soft_skills}
                                onChange={(e) => updateField('soft_skills', e.target.value)}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all"
                            />
                        </section>

                        {/* Info Box */}
                        <div className="glass-card p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5">
                            <div className="flex items-start gap-4">
                                <div className="text-3xl">✨</div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2">Generate All 6 Templates</h3>
                                    <p className="text-gray-400 text-sm">
                                        When you click "Generate Resumes", we'll create 6 different resume designs for you:
                                        Modern Professional, Creative Designer, Tech/Developer, Executive, Minimalist, and Bold & Colorful.
                                        You can then choose your favorite or download them all!
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => router.push('/')}
                                className="px-8 py-3 glass-card rounded-xl hover:bg-white/10 transition-all font-semibold"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all disabled:opacity-50 hover:-translate-y-1"
                            >
                                {loading ? (
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Creating 6 Resumes...
                                        </div>
                                        <div className="w-full bg-white/10 rounded-full h-2">
                                            <div
                                                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    '✨ Generate 6 Resume Designs'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}
