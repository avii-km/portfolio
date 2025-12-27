'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ResumeData } from '@/lib/types';
import { resumeApi } from '@/lib/apiService';

export default function LatestResumesPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [resumes, setResumes] = useState<ResumeData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadResumes();
    }, []);

    const loadResumes = async () => {
        try {
            const ids = searchParams.get('ids');
            if (!ids) {
                router.push('/resumes');
                return;
            }

            const resumeIds = ids.split(',').map(id => parseInt(id));
            const resumePromises = resumeIds.map(id => resumeApi.get(id));
            const data = await Promise.all(resumePromises);
            setResumes(data);
        } catch (error) {
            console.error('Error loading resumes:', error);
        } finally {
            setLoading(false);
        }
    };

    const getTemplateColor = (template: string) => {
        const colors: Record<string, string> = {
            modern: 'from-blue-500 to-purple-600',
            creative: 'from-pink-500 to-rose-600',
            tech: 'from-green-500 to-emerald-600',
            executive: 'from-amber-500 to-orange-600',
            minimalist: 'from-gray-500 to-slate-600',
            bold: 'from-violet-500 to-purple-600',
        };
        return colors[template] || 'from-purple-500 to-purple-600';
    };

    const getTemplateIcon = (template: string) => {
        const icons: Record<string, string> = {
            modern: '📄',
            creative: '🎨',
            tech: '💻',
            executive: '👔',
            minimalist: '⚪',
            bold: '⚡',
        };
        return icons[template] || '📄';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl gradient-text">Loading your resumes...</div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            {/* Header */}
            <header className="glass-card border-b border-white/10">
                <div className="container py-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Your <span className="gradient-text">6 Resume Designs</span>
                        </h1>
                        <p className="text-sm text-gray-400 mt-1">Choose your favorite or download them all!</p>
                    </div>
                    <button
                        onClick={() => router.push('/resumes')}
                        className="px-6 py-3 glass-card rounded-xl hover:bg-white/10 transition-all"
                    >
                        View All Resumes
                    </button>
                </div>
            </header>

            {/* Content */}
            <main className="page-content">
                <div className="container py-16">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {resumes.map((resume) => (
                            <div
                                key={resume.id}
                                className="group glass-card p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all hover:scale-105 cursor-pointer"
                                onClick={() => router.push(`/resume/${resume.id}`)}
                            >
                                {/* Template Badge */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`px-4 py-2 rounded-xl bg-gradient-to-r ${getTemplateColor(resume.template)} text-white font-semibold text-sm flex items-center gap-2`}>
                                        <span>{getTemplateIcon(resume.template)}</span>
                                        <span className="capitalize">{resume.template}</span>
                                    </div>
                                </div>

                                {/* Resume Info */}
                                <div className="space-y-3">
                                    <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                                        {resume.full_name}
                                    </h3>
                                    <p className="text-gray-400 text-sm">{resume.email}</p>

                                    {resume.summary && (
                                        <p className="text-gray-300 text-sm line-clamp-2">
                                            {resume.summary}
                                        </p>
                                    )}

                                    {/* Stats */}
                                    <div className="flex gap-4 text-xs text-gray-400 pt-3 border-t border-white/10">
                                        <div className="flex items-center gap-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                            </svg>
                                            <span>{resume.education?.length || 0} Education</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            <span>{resume.experience?.length || 0} Experience</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Hover Effect */}
                                <div className="mt-4 pt-4 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="flex gap-2 text-sm">
                                        <span className="text-purple-400">View & Download →</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => router.push('/create')}
                            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                        >
                            Create Another Set
                        </button>
                        <button
                            onClick={() => router.push('/resumes')}
                            className="px-8 py-4 glass-card rounded-xl hover:bg-white/10 transition-all font-semibold"
                        >
                            View All My Resumes
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
