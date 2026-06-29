import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { blogs } from '../data/blogData';

const formatDate = (date, options) =>
    new Date(date).toLocaleDateString(undefined, options);

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
};

const modalAnimation = {
    initial: { opacity: 0, y: 40, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 30, scale: 0.96 },
    transition: {
        type: 'spring',
        damping: 24,
        stiffness: 240,
    },
};

const ImageLightbox = ({ blog, onClose }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[250] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
    >
        <button
            onClick={onClose}
            aria-label="Close image"
            className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60"
        >
            <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                />
            </svg>
        </button>

        <img
            src={blog.image}
            alt={blog.title || 'Blog post image'}
            className="max-h-[95vh] max-w-[95vw] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
        />
    </motion.div>
);

const BlogOverlay = ({ blog, onClose, onPrev, onNext }) => {
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const hasTitle = blog.title && blog.title.trim().length > 0;
    const hasContent = blog.content && blog.content.trim().length > 0;

    return (
        <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex justify-center bg-black/60 p-4 pt-20 backdrop-blur-md"
            >
                {/* Backdrop */}
                <div className="absolute inset-0" onClick={onClose} />

                {/* Modal Container */}
                <motion.div
                    {...modalAnimation}
                    className="relative z-10 max-h-[80vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-gray-100 bg-gray-300 shadow-2xl p-5 md:p-8 flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close button inside modal container - stays in exact position */}
                    <button
                        onClick={onClose}
                        aria-label="Close details"
                        className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60 cursor-pointer"
                    >
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>

                    {/* Left/Prev Arrow */}
                    {onPrev && (
                        <button
                            onClick={onPrev}
                            aria-label="Previous blog"
                            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60 active:scale-95 shadow-lg cursor-pointer"
                        >
                            <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                    )}

                    {/* Right/Next Arrow */}
                    {onNext && (
                        <button
                            onClick={onNext}
                            aria-label="Next blog"
                            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60 active:scale-95 shadow-lg cursor-pointer"
                        >
                            <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    )}

                    {/* Scrollable Content Wrapper */}
                    <div className="overflow-y-auto no-scrollbar flex-1 flex flex-col gap-4 pr-1 mt-4">
                        {/* Image Header wrapper styled premium */}
                        <button
                            type="button"
                            onClick={() => setIsLightboxOpen(true)}
                            className="relative w-full rounded-xl overflow-hidden flex items-center justify-center cursor-zoom-in group shrink-0"
                        >
                            <img
                                src={blog.image}
                                alt={blog.title || 'Blog post image'}
                                className="w-auto max-w-full h-auto max-h-[55vh] object-contain rounded-xl transform hover:scale-[1.01] transition-transform duration-500 mx-auto"
                            />
                            <div className="absolute inset-0 bg-transparent flex items-center justify-center">
                                <div className="bg-black/60 text-white rounded-full p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                                    </svg>
                                </div>
                            </div>
                        </button>

                        {/* Content section matching details style */}
                        <div className="bg-white rounded-xl p-6 md:p-8 border border-gray-100 shadow-lg text-left">


                            {hasTitle ? (
                                <h2 className="text-xl md:text-2xl font-black text-gray-900 mb-4 leading-tight tracking-tight font-poppins">
                                    {blog.title}
                                </h2>
                            ) : (
                                <h2 className="text-xl font-bold italic text-gray-400 mb-4 leading-tight tracking-tight font-poppins">
                                </h2>
                            )}
                            <div className="mb-4 flex items-center gap-4">
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                                    {formatDate(blog.date, {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                    })}
                                </span>
                            </div>

                            {hasContent ? (
                                <div className="prose max-w-none">
                                    <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium whitespace-pre-line">
                                        {blog.content}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-xs italic text-gray-400">No description.</p>
                            )}
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Lightbox Modal on top of overlay */}
            <AnimatePresence>
                {isLightboxOpen && (
                    <ImageLightbox blog={blog} onClose={() => setIsLightboxOpen(false)} />
                )}
            </AnimatePresence>
        </>
    );
};

const BlogCard = ({ blog, index, isReady, onClick }) => {
    const hasTitle = blog.title && blog.title.trim().length > 0;

    return (
        <motion.article
            variants={fadeUp}
            initial="initial"
            whileInView={isReady ? "animate" : "initial"}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
                duration: 1,
                delay: 0.1 + (index % 3) * 0.1,
            }}
            whileHover={{ y: -6 }}
            onClick={() => onClick(blog)}
            className="group relative cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-black/30 hover:shadow-2xl hover:shadow-black/5 break-inside-avoid mb-6 flex flex-col"
        >
            <div className="block h-full w-full">
                {/* Image Container with natural aspect ratio */}
                <div className="relative overflow-hidden bg-zinc-50 flex items-center justify-center">
                    <img
                        src={blog.image}
                        alt={blog.title || 'Blog post image'}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-102 rounded-t-lg"
                        loading="lazy"
                    />

                    {/* Gradient Overlay for visual aesthetic */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content Area */}
                <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                                {formatDate(blog.date, {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric',
                                })}
                            </span>
                        </div>
                        {hasTitle ? (
                            <h2 className="text-lg font-bold leading-snug tracking-tight text-gray-900 transition-colors group-hover:text-gray-500">
                                {blog.title}
                            </h2>
                        ) : (
                            <h2 className="text-sm font-semibold italic text-gray-400">
                                View Post
                            </h2>
                        )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
};

const Blogs = () => {
    const [isReady, setIsReady] = useState(false);
    const [selectedBlog, setSelectedBlog] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsReady(true), 150);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const originalHtmlOverflow = document.documentElement.style.overflow;
        const originalBodyOverflow = document.body.style.overflow;
        const overflow = selectedBlog ? 'hidden' : '';

        document.documentElement.style.overflow = overflow;
        document.body.style.overflow = overflow;

        if (selectedBlog) {
            document.body.classList.add('blog-overlay-open');
        } else {
            document.body.classList.remove('blog-overlay-open');
        }

        return () => {
            document.documentElement.style.overflow = originalHtmlOverflow;
            document.body.style.overflow = originalBodyOverflow;
            document.body.classList.remove('blog-overlay-open');
        };
    }, [selectedBlog]);

    const sortedBlogs = useMemo(
        () =>
            [...blogs].sort(
                (a, b) => new Date(b.date) - new Date(a.date)
            ),
        []
    );

    const currentIndex = selectedBlog
        ? sortedBlogs.findIndex((b) => b.id === selectedBlog.id)
        : -1;

    return (
        <section className="min-h-screen animate-fadeIn bg-gray-300 px-4 pb-24 pt-28 md:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <motion.div
                    {...fadeUp}
                    transition={{ duration: 0.6 }}
                    className="mb-14 justify-center items-center text-center flex"
                >
                    <h1 className="mt-10 max-w-3xl text-4xl md:text-6xl font-black tracking-tight text-gray-900 leading-none ">
                        Blogs
                    </h1>
                </motion.div>

                {/* Organic Masonry Grid */}
                <div className="columns-1 gap-6 sm:columns-2 lg:columns-4 [&>article]:break-inside-avoid">
                    {sortedBlogs.map((blog, index) => (
                        <BlogCard
                            key={blog.id}
                            blog={blog}
                            index={index}
                            isReady={isReady}
                            onClick={setSelectedBlog}
                        />
                    ))}
                </div>
            </div>

            {/* Premium Overlay */}
            <AnimatePresence>
                {selectedBlog && (
                    <BlogOverlay
                        blog={selectedBlog}
                        onClose={() => setSelectedBlog(null)}
                        onPrev={currentIndex > 0 ? () => setSelectedBlog(sortedBlogs[currentIndex - 1]) : null}
                        onNext={currentIndex < sortedBlogs.length - 1 ? () => setSelectedBlog(sortedBlogs[currentIndex + 1]) : null}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Blogs;