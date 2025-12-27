import { ResumeData } from '@/lib/types';

interface TemplateProps {
    resume: ResumeData;
}

export function ModernTemplate({ resume }: TemplateProps) {
    return (
        <div className="bg-white text-gray-900 p-8 rounded-lg shadow-2xl">
            {/* Header with blue accent */}
            <div className="border-b-4 border-blue-600 pb-4 mb-6">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{resume.full_name}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    {resume.email && <span>✉️ {resume.email}</span>}
                    {resume.phone && <span>📞 {resume.phone}</span>}
                    {resume.location && <span>📍 {resume.location}</span>}
                </div>
            </div>

            {resume.summary && (
                <div className="mb-6">
                    <p className="text-gray-700 leading-relaxed">{resume.summary}</p>
                </div>
            )}

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-blue-600 border-b-2 border-blue-600 pb-2 mb-4">Education</h2>
                    {resume.education.map((edu, idx) => (
                        <div key={idx} className="mb-4">
                            <h3 className="text-lg font-bold">{edu.degree} in {edu.field}</h3>
                            <p className="text-blue-600 font-semibold">{edu.institution}</p>
                            <p className="text-gray-600">{edu.year}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {resume.technical_skills && (
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-blue-600 border-b-2 border-blue-600 pb-2 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {resume.technical_skills.split(',').map((skill, idx) => (
                            <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export function CreativeTemplate({ resume }: TemplateProps) {
    return (
        <div className="bg-gradient-to-br from-pink-50 to-rose-50 text-gray-900 p-8 rounded-lg shadow-2xl">
            {/* Artistic header */}
            <div className="relative mb-8">
                <div className="absolute top-0 left-0 w-32 h-32 bg-pink-200 rounded-full opacity-30 -z-10"></div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-3">
                    {resume.full_name}
                </h1>
                <div className="flex flex-wrap gap-3 text-sm text-gray-700">
                    {resume.email && <span className="bg-white px-3 py-1 rounded-full">✉️ {resume.email}</span>}
                    {resume.phone && <span className="bg-white px-3 py-1 rounded-full">📞 {resume.phone}</span>}
                </div>
            </div>

            {resume.summary && (
                <div className="mb-6 p-4 bg-white rounded-lg border-l-4 border-pink-500">
                    <p className="text-gray-700 italic">{resume.summary}</p>
                </div>
            )}

            {/* Education with creative styling */}
            {resume.education && resume.education.length > 0 && (
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-pink-600 mb-4">🎓 Education</h2>
                    {resume.education.map((edu, idx) => (
                        <div key={idx} className="mb-4 p-4 bg-white rounded-lg shadow">
                            <h3 className="text-lg font-bold text-rose-600">{edu.degree} in {edu.field}</h3>
                            <p className="text-pink-600">{edu.institution}</p>
                            <p className="text-gray-600 text-sm">{edu.year}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills with colorful badges */}
            {resume.technical_skills && (
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-pink-600 mb-4">✨ Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {resume.technical_skills.split(',').map((skill, idx) => (
                            <span key={idx} className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-sm font-semibold shadow">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export function TechTemplate({ resume }: TemplateProps) {
    return (
        <div className="bg-gray-900 text-green-400 p-8 rounded-lg shadow-2xl font-mono border-2 border-green-500">
            {/* Terminal-style header */}
            <div className="border-b-2 border-green-500 pb-4 mb-6">
                <div className="text-xs text-green-600 mb-2">$ whoami</div>
                <h1 className="text-4xl font-bold text-green-400 mb-2">{resume.full_name}</h1>
                <div className="space-y-1 text-sm">
                    {resume.email && <div className="text-green-500">→ email: {resume.email}</div>}
                    {resume.phone && <div className="text-green-500">→ phone: {resume.phone}</div>}
                    {resume.location && <div className="text-green-500">→ location: {resume.location}</div>}
                </div>
            </div>

            {resume.summary && (
                <div className="mb-6 p-4 bg-green-950 border-l-4 border-green-500">
                    <div className="text-xs text-green-600 mb-2">$ cat summary.txt</div>
                    <p className="text-green-300">{resume.summary}</p>
                </div>
            )}

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
                <div className="mb-6">
                    <div className="text-xs text-green-600 mb-2">$ ls education/</div>
                    <h2 className="text-2xl font-bold text-green-400 mb-4">📚 EDUCATION</h2>
                    {resume.education.map((edu, idx) => (
                        <div key={idx} className="mb-4 p-3 bg-green-950 border border-green-700 rounded">
                            <h3 className="text-lg font-bold text-green-300">[{edu.degree}] {edu.field}</h3>
                            <p className="text-green-500">@ {edu.institution}</p>
                            <p className="text-green-600 text-sm">{edu.year}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {resume.technical_skills && (
                <div className="mb-6">
                    <div className="text-xs text-green-600 mb-2">$ ./list_skills.sh</div>
                    <h2 className="text-2xl font-bold text-green-400 mb-4">💻 TECH STACK</h2>
                    <div className="flex flex-wrap gap-2">
                        {resume.technical_skills.split(',').map((skill, idx) => (
                            <span key={idx} className="px-3 py-1 bg-green-900 border border-green-500 text-green-300 rounded text-sm">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export function ExecutiveTemplate({ resume }: TemplateProps) {
    return (
        <div className="bg-white text-gray-900 p-8 rounded-lg shadow-2xl border-t-8 border-amber-600">
            {/* Executive header */}
            <div className="text-center border-b-2 border-amber-600 pb-6 mb-6">
                <h1 className="text-5xl font-serif font-bold text-gray-900 mb-3">{resume.full_name}</h1>
                <div className="flex justify-center gap-6 text-sm text-gray-600">
                    {resume.email && <span>{resume.email}</span>}
                    {resume.phone && <span>|</span>}
                    {resume.phone && <span>{resume.phone}</span>}
                    {resume.location && <span>|</span>}
                    {resume.location && <span>{resume.location}</span>}
                </div>
            </div>

            {resume.summary && (
                <div className="mb-8 text-center">
                    <h2 className="text-sm uppercase tracking-widest text-amber-700 font-semibold mb-3">Executive Summary</h2>
                    <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">{resume.summary}</p>
                </div>
            )}

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-sm uppercase tracking-widest text-amber-700 font-semibold mb-4 pb-2 border-b border-amber-300">
                        Education & Credentials
                    </h2>
                    {resume.education.map((edu, idx) => (
                        <div key={idx} className="mb-4 flex justify-between">
                            <div>
                                <h3 className="text-lg font-semibold">{edu.degree}, {edu.field}</h3>
                                <p className="text-amber-700">{edu.institution}</p>
                            </div>
                            <div className="text-right text-gray-600">
                                <p>{edu.year}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {resume.technical_skills && (
                <div className="mb-6">
                    <h2 className="text-sm uppercase tracking-widest text-amber-700 font-semibold mb-4 pb-2 border-b border-amber-300">
                        Core Competencies
                    </h2>
                    <div className="grid grid-cols-3 gap-3">
                        {resume.technical_skills.split(',').map((skill, idx) => (
                            <div key={idx} className="text-center p-2 bg-amber-50 border border-amber-200 rounded">
                                <span className="text-sm font-semibold text-gray-800">{skill.trim()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export function MinimalistTemplate({ resume }: TemplateProps) {
    return (
        <div className="bg-white text-gray-900 p-8 rounded-lg shadow-2xl">
            {/* Minimalist header */}
            <div className="mb-8">
                <h1 className="text-6xl font-light text-gray-900 mb-4">{resume.full_name}</h1>
                <div className="flex gap-4 text-xs text-gray-500 uppercase tracking-wider">
                    {resume.email && <span>{resume.email}</span>}
                    {resume.phone && <span>{resume.phone}</span>}
                    {resume.location && <span>{resume.location}</span>}
                </div>
            </div>

            {resume.summary && (
                <div className="mb-8 pb-8 border-b border-gray-200">
                    <p className="text-gray-600 leading-relaxed">{resume.summary}</p>
                </div>
            )}

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
                <div className="mb-8 pb-8 border-b border-gray-200">
                    <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Education</h2>
                    {resume.education.map((edu, idx) => (
                        <div key={idx} className="mb-6">
                            <h3 className="text-xl font-light">{edu.degree}, {edu.field}</h3>
                            <p className="text-gray-600 text-sm">{edu.institution} · {edu.year}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {resume.technical_skills && (
                <div className="mb-8">
                    <h2 className="text-xs uppercase tracking-widest text-gray-400 mb-6">Skills</h2>
                    <div className="flex flex-wrap gap-4">
                        {resume.technical_skills.split(',').map((skill, idx) => (
                            <span key={idx} className="text-sm text-gray-700">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export function BoldTemplate({ resume }: TemplateProps) {
    return (
        <div className="bg-gradient-to-br from-purple-900 via-violet-900 to-indigo-900 text-white p-8 rounded-lg shadow-2xl">
            {/* Bold colorful header */}
            <div className="mb-8 relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-400 rounded-full opacity-20 blur-3xl"></div>
                <h1 className="text-6xl font-black bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4">
                    {resume.full_name}
                </h1>
                <div className="flex flex-wrap gap-3 text-sm">
                    {resume.email && (
                        <span className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full font-semibold">
                            {resume.email}
                        </span>
                    )}
                    {resume.phone && (
                        <span className="px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full font-semibold">
                            {resume.phone}
                        </span>
                    )}
                </div>
            </div>

            {resume.summary && (
                <div className="mb-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                    <p className="text-white leading-relaxed text-lg">{resume.summary}</p>
                </div>
            )}

            {/* Education */}
            {resume.education && resume.education.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-6">
                        🎓 EDUCATION
                    </h2>
                    {resume.education.map((edu, idx) => (
                        <div key={idx} className="mb-4 p-5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                            <h3 className="text-2xl font-bold text-yellow-300">{edu.degree}</h3>
                            <p className="text-xl text-cyan-300">{edu.field}</p>
                            <p className="text-pink-300">{edu.institution}</p>
                            <p className="text-white/70">{edu.year}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Skills */}
            {resume.technical_skills && (
                <div className="mb-6">
                    <h2 className="text-4xl font-black bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-6">
                        ⚡ SKILLS
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {resume.technical_skills.split(',').map((skill, idx) => {
                            const gradients = [
                                'from-pink-500 to-rose-500',
                                'from-purple-500 to-violet-500',
                                'from-cyan-500 to-blue-500',
                                'from-yellow-500 to-orange-500',
                            ];
                            const gradient = gradients[idx % gradients.length];
                            return (
                                <span
                                    key={idx}
                                    className={`px-5 py-3 bg-gradient-to-r ${gradient} rounded-xl font-bold text-white shadow-lg text-lg`}
                                >
                                    {skill.trim()}
                                </span>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
