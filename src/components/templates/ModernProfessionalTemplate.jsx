import { Mail, Phone, MapPin, GraduationCap, Award, Wrench, Briefcase, Building } from "lucide-react";

const ModernProfessionalTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
        });
    };

    return (
        <div className="max-w-4xl mx-auto flex bg-white" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            {/* Left Sidebar - Dark */}
            <div className="w-1/3 text-white p-6 flex flex-col items-center" style={{ background: accentColor }}>
                {/* Profile Image */}
                {data.personal_info?.image && typeof data.personal_info.image === 'string' ? (
                    <div style={{ 
                        width: '140px', 
                        height: '140px', 
                        borderRadius: '50%', 
                        overflow: 'hidden',
                        border: '4px solid rgba(255, 255, 255, 0.3)',
                        marginBottom: '20px',
                        marginTop: '10px'
                    }}>
                        <img 
                            src={data.personal_info.image} 
                            alt="Profile" 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                ) : (
                    data.personal_info?.image && typeof data.personal_info.image === 'object' ? (
                        <div style={{ 
                            width: '140px', 
                            height: '140px', 
                            borderRadius: '50%', 
                            overflow: 'hidden',
                            border: '4px solid rgba(255, 255, 255, 0.3)',
                            marginBottom: '20px',
                            marginTop: '10px'
                        }}>
                            <img 
                                src={URL.createObjectURL(data.personal_info.image)} 
                                alt="Profile" 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    ) : null
                )}

                {/* Name */}
                <h1 className="text-2xl font-bold mb-6 text-center" style={{ letterSpacing: '0.5px' }}>
                    {data.personal_info?.full_name || "Your Name"}
                </h1>

                {/* Contact Information with Icons */}
                <div className="w-full space-y-3">
                    {data.personal_info?.profession && (
                        <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                                <Briefcase size={16} style={{ color: accentColor }} />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-xs">Profession:</p>
                                <p className="text-xs opacity-90">{data.personal_info.profession}</p>
                            </div>
                        </div>
                    )}

                    {data.personal_info?.location && (
                        <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                                <Building size={16} style={{ color: accentColor }} />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-xs">City:</p>
                                <p className="text-xs opacity-90">{data.personal_info.location}</p>
                            </div>
                        </div>
                    )}

                    {data.personal_info?.email && (
                        <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                                <Mail size={16} style={{ color: accentColor }} />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-xs">Email:</p>
                                <p className="text-xs opacity-90 break-words">{data.personal_info.email}</p>
                            </div>
                        </div>
                    )}

                    {data.personal_info?.phone && (
                        <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                                <Phone size={16} style={{ color: accentColor }} />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-xs">Phone:</p>
                                <p className="text-xs opacity-90">{data.personal_info.phone}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Column - Light */}
            <div className="w-2/3 bg-gray-50 p-6" style={{ background: '#F5F5F0' }}>
                {/* Education Section */}
                {data.education && data.education.length > 0 && (
                    <section className="mb-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: accentColor }}>
                                <GraduationCap size={20} className="text-white" />
                            </div>
                            <h2 className="text-xl font-bold uppercase" style={{ color: accentColor, letterSpacing: '0.5px' }}>
                                Education
                            </h2>
                        </div>
                        <hr className="border-gray-300 mb-3" />
                        <ul className="space-y-1 ml-1 text-sm" style={{ color: '#2d3748' }}>
                            {data.education.map((edu, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <div>
                                        <span className="font-semibold">{formatDate(edu.graduation_date)} - </span>
                                        <span>{edu.degree} - {edu.institution}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Professional Summary as Achievements */}
                {data.professional_summary && (
                    <section className="mb-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: accentColor }}>
                                <Award size={20} className="text-white" />
                            </div>
                            <h2 className="text-xl font-bold uppercase" style={{ color: accentColor, letterSpacing: '0.5px' }}>
                                Profile
                            </h2>
                        </div>
                        <hr className="border-gray-300 mb-3" />
                        <p className="ml-1 text-sm" style={{ color: '#2d3748', lineHeight: '1.5' }}>
                            {data.professional_summary}
                        </p>
                    </section>
                )}

                {/* Skills Section */}
                {data.skills && data.skills.length > 0 && (
                    <section className="mb-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: accentColor }}>
                                <Wrench size={20} className="text-white" />
                            </div>
                            <h2 className="text-xl font-bold uppercase" style={{ color: accentColor, letterSpacing: '0.5px' }}>
                                Skills
                            </h2>
                        </div>
                        <hr className="border-gray-300 mb-3" />
                        <ul className="space-y-1 ml-1 text-sm" style={{ color: '#2d3748' }}>
                            {data.skills.map((skill, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <span>{skill}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Work Experience */}
                {data.experience && data.experience.length > 0 && (
                    <section className="mb-5">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: accentColor }}>
                                <Briefcase size={20} className="text-white" />
                            </div>
                            <h2 className="text-xl font-bold uppercase" style={{ color: accentColor, letterSpacing: '0.5px' }}>
                                Work Experience
                            </h2>
                        </div>
                        <hr className="border-gray-300 mb-3" />
                        <ul className="space-y-2 ml-1 text-sm" style={{ color: '#2d3748' }}>
                            {data.experience.map((exp, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <span className="font-semibold">{exp.position}, {exp.company}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Projects */}
                {data.project && data.project.length > 0 && (
                    <section>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: accentColor }}>
                                <Briefcase size={20} className="text-white" />
                            </div>
                            <h2 className="text-xl font-bold uppercase" style={{ color: accentColor, letterSpacing: '0.5px' }}>
                                Projects
                            </h2>
                        </div>
                        <hr className="border-gray-300 mb-3" />
                        <ul className="space-y-1 ml-1 text-sm" style={{ color: '#2d3748' }}>
                            {data.project.map((project, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <span className="font-semibold">{project.name}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ModernProfessionalTemplate;
