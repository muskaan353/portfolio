import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce application with product listing, shopping cart, and payment integration. Built with React and Node.js with MongoDB for data management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: 'bg-gradient-to-br from-blue-400 to-blue-600',
    },
    {
      id: 2,
      title: 'Task Management App',
      description:
        'A collaborative task management application with real-time updates, user authentication, and task categorization. Features drag-and-drop functionality.',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: 'bg-gradient-to-br from-purple-400 to-purple-600',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description:
        'A responsive weather application that fetches real-time weather data from an API. Shows current weather, forecasts, and weather maps with beautiful UI.',
      technologies: ['React', 'OpenWeather API', 'Axios', 'Chart.js'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
    },
    {
      id: 4,
      title: 'Social Media Dashboard',
      description:
        'A modern social media dashboard with analytics, user statistics, and interactive charts. Features dark mode toggle and responsive design.',
      technologies: ['React', 'Recharts', 'Tailwind CSS', 'React Icons'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: 'bg-gradient-to-br from-pink-400 to-pink-600',
    },
    {
      id: 5,
      title: 'Blog Platform',
      description:
        'A full-featured blog platform with markdown support, comments section, and user authentication. Includes admin panel for content management.',
      technologies: ['React', 'Express', 'PostgreSQL', 'JWT'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: 'bg-gradient-to-br from-green-400 to-green-600',
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description:
        'A modern and responsive portfolio website showcasing projects, skills, and experience. Built with React and Tailwind CSS with smooth animations.',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'React Icons'],
      github: 'https://github.com',
      live: 'https://example.com',
      image: 'bg-gradient-to-br from-orange-400 to-orange-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-gray-800 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              My Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto" />
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className="group bg-gray-50 dark:bg-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                whileHover={{ y: -10 }}
              >
                {/* Project Image */}
                <div className={`w-full h-48 ${project.image} relative overflow-hidden`}>
                  <motion.div
                    className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-4">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white rounded-full text-gray-800 hover:bg-gray-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaGithub size={24} />
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white rounded-full text-gray-800 hover:bg-gray-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaExternalLinkAlt size={24} />
                      </motion.a>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-4 bg-gray-900 dark:bg-gray-900 text-white rounded-lg text-center font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaGithub /> Code
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-4 bg-indigo-600 text-white rounded-lg text-center font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt /> Live
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
