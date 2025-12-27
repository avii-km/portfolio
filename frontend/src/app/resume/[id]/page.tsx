'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ResumeData, Comment } from '@/lib/types';
import { resumeApi, commentApi } from '@/lib/apiService';
import { downloadBlob } from '@/lib/utils';
import { ModernTemplate, CreativeTemplate, TechTemplate, ExecutiveTemplate, MinimalistTemplate, BoldTemplate } from '@/components/templates';

export default function ResumePage() {
    const params = useParams();
    const router = useRouter();
    const resumeId = parseInt(params.id as string);

    const [resume, setResume] = useState<ResumeData | null>(null);
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState('');

    useEffect(() => {
        loadResume();
        loadComments();
    }, [resumeId]);

    const loadResume = async () => {
        try {
            const data = await resumeApi.get(resumeId);
            setResume(data);
        } catch (error) {
            console.error('Error loading resume:', error);
            alert('Failed to load resume');
        } finally {
            setLoading(false);
        }
    };

    const loadComments = async () => {
        try {
            const data = await commentApi.list(resumeId);
            setComments(data);
        } catch (error) {
            console.error('Error loading comments:', error);
        }
    };

    const handleEnhance = async () => {
        try {
            const enhanced = await resumeApi.enhance(resumeId);
            setResume(enhanced);
            alert('Content enhanced successfully!');
        } catch (error) {
            console.error('Error enhancing resume:', error);
            alert('Failed to enhance content');
        }
    };

    const handleExportPDF = async () => {
        try {
            console.log('Attempting to export PDF for resume ID:', resumeId);
            const blob = await resumeApi.exportPDF(resumeId);
            downloadBlob(blob, `${resume?.full_name}_Resume.pdf`);
            alert('PDF downloaded successfully!');
        } catch (error: any) {
            console.error('Error exporting PDF:', error);
            if (error.code === 'ERR_NETWORK') {
                alert('Cannot connect to backend server. Please make sure the backend is running on http://localhost:8000');
            } else if (error.response) {
                alert(`Failed to export PDF: ${error.response.data?.detail || error.message}`);
            } else {
                alert('Failed to export PDF. Please try again.');
            }
        }
    };

    const handleAddComment = async () => {
        if (!newComment.trim()) return;

        try {
            await commentApi.create(resumeId, {
                comment_text: newComment,
                section_type: 'general',
            });
            setNewComment('');
            loadComments();
        } catch (error) {
            console.error('Error adding comment:', error);
            alert('Failed to add comment');
        }
    };

    const handleApplyComment = async (commentId: number) => {
        try {
            await commentApi.apply(commentId);
            loadResume();
            loadComments();
            alert('Comment applied successfully!');
        } catch (error) {
            console.error('Error applying comment:', error);
            alert('Failed to apply comment');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl gradient-text">Loading resume...</div>
            </div>
        );
    }

    if (!resume) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="text-2xl text-red-400">Resume not found</div>
                    <button
                        onClick={() => router.push('/')}
                        className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            {/* Header */}
            <header className="glass-card border-b border-white/10">
                <div className="container py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">
                            <span className="gradient-text">{resume.full_name}</span>'s Resume
                        </h1>
                        <p className="text-sm text-gray-400 mt-1 capitalize">{resume.template} Template</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={() => setShowComments(!showComments)}
                            className="px-4 py-2 glass-card rounded-lg hover:bg-white/10 transition-all"
                        >
                            💬 Comments ({comments.length})
                        </button>
                        <button
                            onClick={handleEnhance}
                            className="px-4 py-2 glass-card rounded-lg hover:bg-white/10 transition-all"
                        >
                            ✨ Enhance
                        </button>
                        <button
                            onClick={handleExportPDF}
                            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg hover:shadow-lg transition-all"
                        >
                            📥 Download PDF
                        </button>
                        <button
                            onClick={() => router.push('/resumes')}
                            className="px-4 py-2 glass-card rounded-lg hover:bg-white/10 transition-all"
                        >
                            ← Back
                        </button>
                    </div>
                </div>
            </header>

            <main className="page-content">
                <div className="container py-12">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Resume Preview */}
                        <div className="flex-1">
                            <div className="glass-card p-6 sm:p-8 rounded-2xl">
                                {/* Render appropriate template based on resume.template */}
                                {resume.template === 'modern' && <ModernTemplate resume={resume} />}
                                {resume.template === 'creative' && <CreativeTemplate resume={resume} />}
                                {resume.template === 'tech' && <TechTemplate resume={resume} />}
                                {resume.template === 'executive' && <ExecutiveTemplate resume={resume} />}
                                {resume.template === 'minimalist' && <MinimalistTemplate resume={resume} />}
                                {resume.template === 'bold' && <BoldTemplate resume={resume} />}
                            </div>
                        </div>

                        {/* Comments Panel */}
                        {showComments && (
                            <div className="w-full lg:w-96">
                                <div className="glass-card p-6 rounded-2xl lg:sticky lg:top-24">
                                    <h2 className="text-xl font-bold gradient-text mb-4">Comments & Feedback</h2>

                                    {/* Add Comment */}
                                    <div className="mb-6">
                                        <textarea
                                            value={newComment}
                                            onChange={(e) => setNewComment(e.target.value)}
                                            placeholder="Add your feedback..."
                                            rows={3}
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 mb-2"
                                        />
                                        <button
                                            onClick={handleAddComment}
                                            className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg hover:shadow-lg transition-all"
                                        >
                                            Add Comment
                                        </button>
                                    </div>

                                    {/* Comments List */}
                                    <div className="space-y-4 max-h-96 overflow-y-auto">
                                        {comments.length === 0 ? (
                                            <p className="text-gray-400 text-center py-8">No comments yet</p>
                                        ) : (
                                            comments.map((comment) => (
                                                <div key={comment.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                                                    <p className="text-sm text-gray-300 mb-2">{comment.comment_text}</p>
                                                    <div className="flex justify-between items-center text-xs">
                                                        <span className={`px-2 py-1 rounded ${comment.status === 'applied' ? 'bg-green-500/20 text-green-400' :
                                                            comment.status === 'dismissed' ? 'bg-red-500/20 text-red-400' :
                                                                'bg-yellow-500/20 text-yellow-400'
                                                            }`}>
                                                            {comment.status}
                                                        </span>
                                                        {comment.status === 'pending' && (
                                                            <button
                                                                onClick={() => handleApplyComment(comment.id)}
                                                                className="px-3 py-1 bg-purple-600 rounded hover:bg-purple-700 transition-all"
                                                            >
                                                                Apply
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
