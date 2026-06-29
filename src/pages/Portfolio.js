import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/projectData';

const Portfolio = () => {
  return (
    <section className="min-h-screen pt-28 pb-24 px-4 md:px-8 bg-gray-300 animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center flex flex-col items-center justify-center"
        >

        </motion.div>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 justify-center items-center text-center flex"
        >
          <h1 className="text-4xl mt-10 md:text-6xl font-black tracking-tight text-gray-900 leading-none max-w-3xl ">
            Projects
          </h1>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-items-center"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="group w-full max-w-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`
                bg-white 
                rounded-xl 
                overflow-hidden 
                transition-all duration-500 ease-out
                h-full flex flex-col
                border border-gray-100 
                hover:border-gray-200 
                hover:shadow-lg hover:shadow-black/5
                hover:-translate-y-1
                ${project.comingSoon
                  ? 'bg-gradient-to-br from-gray-50/50 to-gray-100/50 border-dashed border-gray-300'
                  : ''
                }
              `}>
                <div className="relative h-56 sm:h-48 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  {project.comingSoon ? (
                    <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
                    </div>
                  ) : (
                    <div className="relative w-full h-full">
                      <img
                        src={project.image}
                        alt={`${project.title} Project Preview`}
                        className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col md:p-5">
                  <h3 className="font-poppins text-xl md:text-lg font-bold uppercase text-gray-900 mb-4 justify-center items-center text-center ">
                    {project.title}
                  </h3>

                  <div className="mt-auto">
                    <Link
                      to={`/portfolio/${project.id}`}
                      className="
                          block w-full
                          bg-black text-white 
                          py-3 px-5 
                          rounded-lg 
                          no-underline 
                          font-poppins text-sm font-black italic uppercase tracking-widest
                          transition-all duration-300 
                          text-center 
                          hover:bg-gray-800 
                          hover:shadow-md hover:shadow-black/20
                          active:scale-[0.98]
                        "
                    >
                      {project.linkText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.section>
      </div>
    </section>
  );
};

export default Portfolio;
