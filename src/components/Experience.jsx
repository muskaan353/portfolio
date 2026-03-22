import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaTrophy, FaCertificate } from 'react-icons/fa';

const Experience = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const experiences = [
    {
      icon: FaBriefcase,
      title: 'Web Development Internship',
      company: 'Tech Startup XYZ',
      period: 'Jun 2023 - Aug 2023',
      description:
        'Worked on building responsive web applications using React and Tailwind CSS. Collaborated with the team to implement new features and fix bugs.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaTrophy,
      title: 'Hackathon Winner',
      company: 'National Coding Competition',
      period: 'Mar 2023',
      description:
        'Won first prize for developing an innovative mobile application. Demonstrated strong problem-solving and teamwork skills.',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: FaCertificate,
      title: 'React Certification',
      company: 'Udemy',
      period: 'Dec 2022',
      description:
        'Completed comprehensive React course covering hooks, state management, and advanced concepts.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaCertificate,
      title: 'Full Stack Development',
      company: 'Coursera',
      period: 'Sep 2022',
      description:
        'Completed specialization in full-stack web development covering frontend and backend technologies.',
      color: 'from-purple-500 to-purple-600',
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden"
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
              Experience & Achievements
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto" />
          </motion.div>

          {/* Timeline */}
          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  {/* Timeline Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow h-full">
                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.color} text-white mb-4`}
                    >
                      <Icon size={32} />
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {exp.title}
                    </h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
                      {exp.company}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      {exp.period}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Decorative Line */}
                    <motion.div
                      className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${exp.color} rounded-b-2xl`}
                      initial={{ width: 0 }}
                      animate={inView ? { width: '100%' } : { width: 0 }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>

                  {/* Timeline Dot */}
                  {index < experiences.length - 1 && (
                    <motion.div
                      className="hidden md:flex absolute -right-8 top-1/2 transform -translate-y-1/2 items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-6 h-6 bg-indigo-600 rounded-full border-4 border-white dark:border-gray-800" />
                      {index < experiences.length - 1 && (
                        <div className="absolute w-1 h-32 bg-gradient-to-b from-indigo-600 to-transparent top-full" />
                      )}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Internships', value: '1' },
              { label: 'Awards', value: '2' },
              { label: 'Certifications', value: '2' },
              { label: 'Learning Hours', value: '500+' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow"
                whileHover={{ y: -5 }}
              >
                <p className="text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-600 dark:text-gray-400 font-semibold">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
