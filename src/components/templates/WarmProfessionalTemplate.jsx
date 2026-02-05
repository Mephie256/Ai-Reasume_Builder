import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const WarmProfessionalTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    // Helper to convert hex to rgb with opacity
    const hexToRgba = (hex, alpha = 1) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    return (
        <div className="max-w-4xl mx-auto bg-white" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            {/* Header with Profile Image */}
            <div className="relative" style={{ 
                background: `linear-gradient(135deg, ${hexToRgba(accentColor, 0.8)} 0%, ${hexToRgba(accentColor, 0.6)} 100%)`,
                height: '140px'
            }}>
                <div className="absolute" style={{ top: '15px', left: '15px', bottom: '15px', right: '42%' }}>
                    {/* Profile Image */}
                    {data.personal_info?.image && typeof data.personal_info.image === 'string' ? (
                        <div style={{ 
                            width: '110px', 
                            height: '110px', 
                            borderRadius: '50%', 
                            overflow: 'hidden',
                            border: '5px solid white',
                            background: 'white'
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
                                width: '110px', 
                                height: '110px', 
                                borderRadius: '50%', 
                                overflow: 'hidden',
                                border: '5px solid white',
                                background: 'white'
                            }}>
                                <img 
                                    src={URL.createObjectURL(data.personal_info.image)} 
                                    alt="Profile" 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        ) : null
                    )}
                </div>

                {/* Name and Contact Info in Header */}
                <div className="absolute" style={{ right: '30px', top: '50%', transform: 'translateY(-50%)' }}>
                    <h1 className="text-white font-bold mb-1" style={{ fontSize: '26px', letterSpacing: '0.5px' }}>
                        {data.personal_info?.full_name || "Your Name"}
                    </h1>
                    <div className="text-white space-y-0.5" style={{ fontSize: '11px' }}>
                        {data.personal_info?.location && <div>{data.personal_info.location}</div>}
                        {data.personal_info?.phone && <div>{data.personal_info.phone}</div>}
                        {data.personal_info?.email && <div>{data.personal_info.email}</div>}
                    </div>
                </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-12">
                {/* Left Column - Light Background */}
                <div className="col-span-5 p-6" style={{ 
                    background: `linear-gradient(180deg, ${hexToRgba(accentColor, 0.15)} 0%, ${hexToRgba(accentColor, 0.08)} 100%)`
                }}>
                    {/* Professional Summary */}
                    {data.professional_summary && (
                        <section className="mb-5">
                            <div 
                                className="inline-block px-3 py-1 rounded-full text-white font-semibold mb-3" 
                                style={{ 
                                    background: accentColor,
                                    fontSize: '11px',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                Professional Summary
                            </div>
                            <p className="text-xs leading-relaxed text-gray-800">
                                {data.professional_summary}
                            </p>
                        </section>
                    )}

                    {/* Education */}
                    {data.education && data.education.length > 0 && (
                        <section className="mb-5">
                            <div 
                                className="inline-block px-3 py-1 rounded-full text-white font-semibold mb-3" 
                                style={{ 
                                    background: accentColor,
                                    fontSize: '11px',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                Education
                            </div>
                            <div className="space-y-3">
                                {data.education.map((edu, index) => (
                                    <div key={index} style={{ fontSize: '12px' }}>
                                        <p className="font-bold text-gray-900">{edu.degree}</p>
                                        <p className="text-gray-700">{edu.institution}</p>
                                        {edu.graduation_date && (
                                            <p className="text-gray-600 text-xs mt-0.5">
                                                {formatDate(edu.graduation_date)}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills with Progress Bars */}
                    {data.skills && data.skills.length > 0 && (
                        <section>
                            <div 
                                className="inline-block px-3 py-1 rounded-full text-white font-semibold mb-3" 
                                style={{ 
                                    background: accentColor,
                                    fontSize: '11px',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                Key Skills
                            </div>
                            <div className="space-y-2">
                                {data.skills.map((skill, index) => {
                                    const percentages = [90, 75, 80, 70, 85];
                                    const percentage = percentages[index % percentages.length];
                                    
                                    return (
                                        <div key={index}>
                                            <p className="text-gray-900 mb-1 text-xs font-medium">
                                                {skill}
                                            </p>
                                            <div className="w-full bg-white rounded-full h-1.5 overflow-hidden">
                                                <div 
                                                    className="h-full rounded-full transition-all"
                                                    style={{ 
                                                        width: `${percentage}%`,
                                                        background: `linear-gradient(90deg, ${accentColor} 0%, ${hexToRgba(accentColor, 0.7)} 100%)`
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column - Experience */}
                <div className="col-span-7 p-6 bg-white">
                    {/* Professional Experience */}
                    {data.experience && data.experience.length > 0 && (
                        <section className="mb-5">
                            <div 
                                className="inline-block px-3 py-1 rounded-full text-white font-semibold mb-3" 
                                style={{ 
                                    background: accentColor,
                                    fontSize: '11px',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                Professional Experience
                            </div>
                            <div className="space-y-4">
                                {data.experience.map((exp, index) => (
                                    <div key={index}>
                                        <div className="mb-1">
                                            <h3 className="font-bold text-gray-900 text-sm">
                                                {exp.position}
                                            </h3>
                                            <p className="text-gray-700 italic text-xs">
                                                {exp.company} • {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                            </p>
                                        </div>
                                        {exp.description && (
                                            <ul className="list-disc list-inside text-gray-700 space-y-0.5 ml-2 text-xs leading-relaxed">
                                                {exp.description.split("\n").slice(0, 2).map((line, i) => (
                                                    <li key={i}>{line}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {data.project && data.project.length > 0 && (
                        <section>
                            <div 
                                className="inline-block px-3 py-1 rounded-full text-white font-semibold mb-3" 
                                style={{ 
                                    background: accentColor,
                                    fontSize: '11px',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                Projects
                            </div>
                            <div className="space-y-3">
                                {data.project.map((project, index) => (
                                    <div key={index}>
                                        <h3 className="font-bold text-gray-900 text-sm">
                                            {project.name}
                                        </h3>
                                        <p className="text-gray-700 italic text-xs">
                                            {project.type}
                                        </p>
                                        {project.description && (
                                            <p className="text-gray-700 text-xs mt-1 leading-relaxed">
                                                {project.description.split("\n")[0]}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WarmProfessionalTemplate;
