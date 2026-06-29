import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/projectData';

const ProjectDetails = () => {
    const { id } = useParams();
    const project = projects.find(p => p.id === id);

    if (!project) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-32">
                <h1 className="text-3xl font-bold text-gray-800 mb-4 italic uppercase tracking-tighter">Project Not Found</h1>
                <Link to="/portfolio" className="text-black hover:underline hover:text-gray-500 italic font-medium">Back</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 md:px-8">
            <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <Link to="/portfolio" className="inline-flex items-center text-black font-bold hover:text-gray-500 mb-12 transition-all hover:-translate-x-1">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span className="italic uppercase tracking-widest text-sm font-poppins">Back</span>
                </Link>

                <div className="relative h-[300px] md:h-[500px] w-full rounded-3xl overflow-hidden mb-12 shadow-2xl bg-gray-50 flex items-center justify-center border border-gray-100">
                    {project.image ? (
                        <>
                            <img
                                src={project.image}
                                alt={project.title}
                                className="max-w-full max-h-full object-contain p-8 transform hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent pointer-events-none" />
                        </>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                            <span className="text-4xl md:text-6xl font-black text-gray-300 uppercase italic tracking-tighter">
                                {project.title}
                            </span>
                        </div>
                    )}
                </div>

                <div className="prose max-w-none">

                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-10 leading-[1.1] tracking-tight italic uppercase font-poppins">
                        {project.title}
                    </h1>

                    <div className="mb-20">
                        <h2 className="text-xl font-bold uppercase italic text-black tracking-widest mb-6 font-poppins">Overview</h2>
                        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium">
                            {project.details || "Details coming soon..."}
                        </p>
                    </div>
                    <div className="mb-14">
                        <h2 className="text-xl font-bold uppercase italic text-black tracking-widest mb-6 font-poppins">Tech Stack</h2>
                        <div className="flex flex-wrap items-center gap-4 mt-2">
                            {project.tech.map((tech, i) => (
                                <div key={i} className="relative group/icon cursor-help bg-white p-2 rounded-xl border border-gray-100 shadow-sm hover:shadow-black/10 transition-all hover:-translate-y-1">
                                    <img
                                        src={`https://skillicons.dev/icons?i=${tech}`}
                                        alt={tech}
                                        className="w-10 h-10"
                                    />
                                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/icon:opacity-100 transition-opacity pointer-events-none uppercase font-bold tracking-widest whitespace-nowrap z-50">
                                        {tech}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* System Architecture Section */}
                    {project.architecture && (
                        <div className="mb-24">
                            <h2 className="text-xl font-bold uppercase italic text-black tracking-widest mb-10 font-poppins text-center md:text-left">System Architecture</h2>
                            <div className="flex flex-col items-center gap-6 p-8 md:p-12 bg-gray-50/50 rounded-[3rem] border border-gray-100 shadow-inner">
                                {project.architecture.map((layer, index) => (
                                    <div key={index} className="flex flex-col items-center w-full">
                                        {layer.type === 'layer' ? (
                                            <div className="flex flex-wrap justify-center gap-4 w-full">
                                                {layer.items.map((item, itemIdx) => (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.9 }}
                                                        whileInView={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: itemIdx * 0.1 }}
                                                        key={itemIdx}
                                                        className="bg-white border border-black/20 rounded-2xl p-6 min-w-[180px] text-center shadow-lg shadow-black/5 group hover:border-black/50 transition-colors"
                                                    >
                                                        <div className="text-lg font-bold text-gray-900 mb-1">{item.title}</div>
                                                        {item.description && (
                                                            <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">{item.description}</div>
                                                        )}
                                                    </motion.div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center py-2">
                                                <div className="text-black opacity-50 mb-1">
                                                    <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                                    </svg>
                                                </div>
                                                <span className="text-[10px] font-black italic uppercase tracking-widest text-black/60">{layer.label}</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                        <div className="flex flex-col justify-end items-start">
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-12 py-5 bg-black text-white rounded-2xl font-black italic uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20 hover:shadow-black/30 font-poppins"
                            >
                                View Project
                            </a>
                        </div>
                    </div>
                </div>
            </motion.article>
        </div>
    );
};

export default ProjectDetails;
