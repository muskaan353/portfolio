import profilePhoto from './assets/muntu.png';
import Skills from './components/Skills';
import certComputational from './assets/computational certificate.png';
import certChatgpt from './assets/chatgpt certificate.png';
import certDsa from './assets/lpuuu.png';
import certSoftware from './assets/softwareeeee.png';
import certGenerative from './assets/masterrrr.png';
import resumeImg from './assets/Muskaan_Resume.png';
import { useState, useEffect } from 'react';

function App() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = ['Data Analyst', 'Web Developer', 'Problem Solver'];

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 100);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 60);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={darkMode ? "bg-slate-950 text-white" : "bg-gray-100 text-gray-900"}>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md ${darkMode ? 'bg-slate-950/80' : 'bg-white/80 text-gray-900'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent" style={{filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.4))'}}>Muskaan's Portfolio</h1>

          <div className="hidden md:flex gap-1">
            {['home','about','education','skills','projects','achievements','training','certificates','contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="px-3 py-1.5 rounded-lg text-lg font-medium text-slate-300 hover:text-cyan-400 hover:bg-cyan-400/10 transition duration-200 capitalize"
              >
                {item}
              </button>
            ))}
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-slate-600 hover:border-cyan-400 transition duration-300 text-lg"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

      </nav>

      {/* HERO */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-20 px-6">
        <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div className="flex flex-col items-center gap-6">
            <div className="w-64 h-64 rounded-2xl overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/20">
              <img src={profilePhoto} className="w-full h-full object-cover" alt="Muskaan Singh" />
            </div>
          </div>

          <div>
            <h1 className="text-5xl font-bold mb-4">Hello, I'm Muskaan Singh</h1>
            <p className="text-3xl text-slate-400 mb-4">
              <span className="text-cyan-400 font-semibold">{displayed}</span>
              <span className="text-cyan-400 animate-pulse">|</span>
            </p>
            <p className="text-slate-400 mb-6">
              I create simple and clean digital solutions. I turn ideas into real and engaging experiences.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition duration-300" style={{boxShadow:'0 0 10px rgba(34,211,238,0.4)'}}
              >
                View Work
              </button>

              <a
                href="/CV_202601061821479495_12323895 (2).pdf"
                download="Muskaan_Singh_CV.pdf"
                className="px-6 py-3 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition duration-300" style={{boxShadow:'0 0 10px rgba(34,211,238,0.2)'}}
              >
                Download CV
              </a>
            </div>
          </div>
        </div>


      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>

        <p className="max-w-3xl mx-auto text-slate-400 leading-relaxed mb-5">
          I am a passionate Data Analyst and Web Developer. I like building simple and user-friendly websites and also working with data to find useful insights. I use tools like JavaScript, React, and basic data analysis techniques to solve real-world problems.
        </p>
        <p className="max-w-3xl mx-auto text-slate-400 leading-relaxed">
          I focus on writing clean and easy-to-understand code. I am always learning new technologies and improving my skills. I enjoy working with data, understanding patterns, and creating websites that people find helpful.
        </p>

        <div className="mt-10 flex justify-center gap-6">
          <a 
            href="https://github.com/muskaan353" 
            target="_blank"
            className="px-6 py-3 bg-slate-800 hover:bg-cyan-400/10 border border-slate-700 hover:border-cyan-400 rounded-lg transition duration-300"
          >
            GitHub
          </a>

          <a 
            href="https://www.linkedin.com/in/muskaan639/" 
            target="_blank"
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition duration-300" style={{boxShadow:'0 0 10px rgba(34,211,238,0.4)'}}
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-20 px-6 bg-slate-950">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyan-400">Education</h2>
            <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="flex flex-col gap-6">
            {[
              {
                school: "Lovely Professional University",
                location: "Phagwara, Punjab",
                degree: "Bachelor of Technology - Computer Science and Engineering",
                grade: "CGPA: 6.34",
                period: "Since Aug 2023",
                icon: "🎓",
                color: "from-cyan-400 to-sky-500",
              },
              {
                school: "MandiMukunda Secondary School",
                location: "Butwal, Nepal",
                degree: "Intermediate",
                grade: "Percentage: 76%",
                period: "Apr 2020 – Mar 2022",
                icon: "🏫",
                color: "from-cyan-500 to-blue-600",
              },
              {
                school: "Siddhartha Vidya Mandir Secondary School",
                location: "Taulihawa, Nepal",
                degree: "Matriculation",
                grade: "Percentage: 81.25%",
                period: "Apr 2019 – Mar 2020",
                icon: "📚",
                color: "from-emerald-500 to-teal-600",
              },
            ].map((edu, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-slate-700 rounded-2xl p-6 hover:border-cyan-400 transition duration-300 shadow-lg flex gap-5 items-start">
                <div className={`w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {edu.icon}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-1">
                    <h3 className="text-white font-bold text-lg">{edu.school}</h3>
                    <span className="text-cyan-400 text-sm font-medium shrink-0">{edu.period}</span>
                  </div>
                  <p className="text-slate-300 text-sm mb-1">{edu.degree}</p>
                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <span className="text-slate-400 text-sm">{edu.location}</span>
                    <span className="hidden md:block text-slate-600">•</span>
                    <span className="text-cyan-400 text-sm font-semibold">{edu.grade}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <Skills />

      {/* PROJECTS */}
      <section id="projects" className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyan-400 mb-4">My Projects</h2>
            <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full"></div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Dynamic Route Optimization for Emergency Services",
                desc: "Real-time route optimization system to minimize emergency response times using AI and geospatial algorithms.",
                tech: ["Python", "TensorFlow", "Google Maps API"],
                image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80",
                github: true,
                demo: false
              },
              {
                title: "AI Review Analyzer",
                desc: "Intelligent sentiment analysis tool that processes customer reviews and generates actionable business insights using NLP.",
                tech: ["Python", "NLP", "scikit-learn"],
                image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
                github: true,
                demo: true
              },
              {
                title: "HR Employee Attrition Dashboard",
                desc: "Interactive Power BI dashboard predicting employee attrition with ML models and real-time HR analytics.",
                tech: ["Power BI", "DAX", "Machine Learning"],
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                github: true,
                demo: true
              },
              {
                title: "Flight Booking System",
                desc: "Full-stack flight booking platform with real-time availability, secure payment integration, and booking management.",
                tech: ["React", "Node.js", "MongoDB"],
                image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
                github: true,
                demo: true
              }
            ].map((project, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-cyan-400 transition duration-300 shadow-lg">
                {/* Project Image Header */}
                <div className="h-48 relative overflow-hidden group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-300"></div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  {/* Project Title */}
                  <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed text-sm">{project.desc}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs border border-cyan-500/50">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    {project.github && (
                      <a href="https://github.com/muskaan353" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg transition text-sm font-semibold">
                        <i className="fab fa-github"></i> View Code
                      </a>
                    )}
                    {project.demo && (
                      <a href="#" className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg transition text-sm font-semibold">
                        <i className="fas fa-external-link-alt"></i> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="py-20 px-6 bg-slate-950">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyan-400">Achievements</h2>
            <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="flex flex-col gap-6">
            {[
              {
                title: "Solved 150+ DSA Problems",
                platform: "LeetCode",
                period: "Nov 2025",
                icon: "🏆",
                color: "from-cyan-400 to-cyan-600",
                points: [
                  "Successfully solved over 150 Data Structures and Algorithms problems across various difficulty levels including easy, medium, and hard.",
                  "Demonstrated strong problem-solving skills and consistency in competitive programming by tackling challenges in arrays, trees, graphs, and dynamic programming."
                ]
              },
              {
                title: "5-Star Gold Rating in Java, C & Python",
                platform: "HackerRank",
                period: "Mar 2025",
                icon: "⭐",
                color: "from-cyan-400 to-cyan-600",
                points: [
                  "Achieved the prestigious 5-Star Gold Rating in Java, C, and Python on HackerRank by consistently solving advanced-level coding challenges.",
                  "Showcased multi-language proficiency and deep understanding of programming concepts, algorithms, and language-specific features across three different languages."
                ]
              },
              {
                title: "Gold Badge in Java",
                platform: "HackerRank",
                period: "",
                icon: "🥇",
                color: "from-cyan-400 to-cyan-600",
                points: [
                  "Earned the Gold Badge in Java on HackerRank by completing a series of progressively challenging Java programming problems with high accuracy.",
                  "Validated strong command over Java fundamentals including OOP concepts, data structures, exception handling, and advanced Java features."
                ]
              },
            ].map((ach, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-cyan-500/30 rounded-2xl p-6 hover:border-cyan-400 transition duration-300 shadow-lg flex gap-5 items-start">
                <div className={`w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br ${ach.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {ach.icon}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-1">
                    <h3 className="text-white font-bold text-lg">{ach.title}</h3>
                    {ach.period && <span className="text-cyan-400 text-sm font-medium shrink-0">{ach.period}</span>}
                  </div>
                  <p className="text-cyan-400 font-semibold text-sm mb-3">{ach.platform}</p>
                  <ul className="flex flex-col gap-2">
                    {ach.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                        <span className="text-cyan-400 mt-1 shrink-0">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TRAINING */}
      <section id="training" className="py-20 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyan-400">Training</h2>
            <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 transition duration-300 shadow-lg">
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-500 flex items-center justify-center text-2xl shadow-lg" style={{boxShadow:'0 0 10px rgba(34,211,238,0.4)'}}>
                💻
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                  <h3 className="text-white font-bold text-xl">Basic of DSA Using C++</h3>
                  <span className="text-cyan-400 text-sm font-medium shrink-0">Jun 2025 – Jul 2025</span>
                </div>
                <p className="text-cyan-400 font-semibold text-sm mb-4">Center for Professional Enhancement</p>
                <ul className="flex flex-col gap-3">
                  {[
                    "Completed structured training covering core concepts including arrays, linked lists, stacks, queues, trees, graphs and hashing.",
                    "Strengthened analytical and problem-solving abilities by applying core algorithms including searching, sorting, recursion, and dynamic programming.",
                    "Applied time and space complexity (Big-O) to evaluate and optimize algorithm performance, while strengthening problem-solving and coding skills through structured exercises and real-world DSA implementations."
                  ].map((point, i) => (
                    <li key={i} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                      <span className="text-cyan-400 mt-1 shrink-0">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section id="certificates" className="py-20 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyan-400">Certificates</h2>
            <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Computational Theory: Language Principles & Finite Automata",
                date: "September 30, 2025",
                img: certComputational,
              },
              {
                title: "ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM",
                date: "September 30, 2025",
                img: certChatgpt,
              },
              {
                title: "Basic of DSA Using C++",
                date: "July 23, 2025",
                img: certDsa,
              },
              {
                title: "Software Development Processes and Methodologies",
                date: "May 15, 2024",
                img: certSoftware,
              },
              {
                title: "Mastering Generative AI & Generative AI Tools",
                date: "August 20, 2025",
                img: certGenerative,
              },
            ].map((cert, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-cyan-400 hover:scale-105 transition duration-300 shadow-lg flex flex-col"
              >
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <h3 className="text-white font-semibold text-sm leading-snug">{cert.title}</h3>
                  <span className="inline-flex items-center gap-1 text-cyan-400 text-xs font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Completed: {cert.date}
                  </span>
                  <button
                    onClick={() => setSelectedCert(cert.img)}
                    className="mt-auto w-full py-2 bg-cyan-500/20 hover:bg-cyan-500 border border-cyan-500/50 hover:border-cyan-500 text-cyan-400 hover:text-white rounded-lg text-sm font-semibold transition duration-300"
                  >
                    View Certificate
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 bg-slate-900 text-center">
        <h2 className="text-5xl font-bold mb-4 text-cyan-400">Get In Touch</h2>

        <p className="text-gray-400 mb-8">Feel free to reach out for collaboration or just a friendly hello 👋</p>

        <div className="flex justify-center gap-6 mb-8">
          <a href="https://github.com/muskaan353" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition flex items-center gap-2">
            <i className="fab fa-github text-xl"></i> GitHub
          </a>

          <a href="https://www.linkedin.com/in/muskaan639/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition flex items-center gap-2">
            <i className="fab fa-linkedin text-xl"></i> LinkedIn
          </a>

          <a href="mailto:muskaansingh654@gmail.com" className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition flex items-center gap-2" style={{boxShadow:'0 0 10px rgba(34,211,238,0.4)'}}>
            <i className="fas fa-envelope text-xl"></i> Email
          </a>
        </div>
      </section>

      {/* Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute -top-10 right-0 text-white text-3xl hover:text-cyan-400 transition"
            >
              ✕
            </button>
            <img src={selectedCert} alt="Certificate" className="w-full rounded-2xl shadow-2xl" />
          </div>
        </div>
      )}

    </div>
  );
}

export default App;