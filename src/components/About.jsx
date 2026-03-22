import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="about"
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
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto" />
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  I'm a passionate software developer with a keen interest in building responsive and user-friendly web applications. With a strong foundation in full-stack development, I enjoy solving complex problems and continuously learning new technologies.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  My journey in web development started with curiosity about how websites work. Today, I combine creativity with technical expertise to deliver solutions that users love.
                </p>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  Education
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-indigo-50 dark:bg-gray-700 rounded-lg">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      B.Tech in Computer Science
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      University Name • 2020 - 2024
                    </p>
                  </div>
                </div>
              </div>

              {/* Career Goals */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  Career Goals
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  I aspire to become a skilled full-stack developer and contribute to innovative projects that make a real-world impact. I'm committed to continuous learning and mastering emerging technologies.
                </p>
              </div>
            </motion.div>

            {/* Right Content - Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-6"
            >
              <motion.div
                className="p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg text-white text-center"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-4xl font-bold mb-2">10+</h4>
                <p className="text-indigo-100">Projects Completed</p>
              </motion.div>

              <motion.div
                className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg text-white text-center"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-4xl font-bold mb-2">5+</h4>
                <p className="text-purple-100">Technologies</p>
              </motion.div>

              <motion.div
                className="p-6 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg text-white text-center"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-4xl font-bold mb-2">1+</h4>
                <p className="text-pink-100">Years Experience</p>
              </motion.div>

              <motion.div
                className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg text-white text-center"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-4xl font-bold mb-2">2</h4>
                <p className="text-orange-100">Certifications</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
