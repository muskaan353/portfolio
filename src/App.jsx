import profilePhoto from './assets/muntu.png';
import Skills from './components/Skills';
import certComputational from './assets/computational certificate.png';
import certChatgpt from './assets/chatgpt certificate.png';
import certDsa from './assets/lpuuu.png';
import certSoftware from './assets/softwareeeee.png';
import certGenerative from './assets/masterrrr.png';
import resumeImg from './assets/Muskaan_Resume.png';
import { useState } from 'react';

function App() {
  const [selectedCert, setSelectedCert] = useState(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold">Muskaan's Portfolio</h1>

          <div className="hidden md:flex gap-6">
            <button onClick={() => scrollToSection('home')}>Home</button>
            <button onClick={() => scrollToSection('about')}>About</button>
            <button onClick={() => scrollToSection('skills')}>Skills</button>
            <button onClick={() => scrollToSection('projects')}>Projects</button>
            <button onClick={() => scrollToSection('certificates')}>Certificates</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div className="flex flex-col items-center gap-6">
            <div className="w-64 h-64 rounded-2xl overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/20">
              <img src={profilePhoto} className="w-full h-full object-cover" alt="Muskaan Singh" />
            </div>
          </div>

          <div>
            <h1 className="text-5xl font-bold mb-4">Hello, I'm Muskaan Singh</h1>
            <p className="text-xl text-slate-400 mb-4">
              <span className="text-cyan-400 font-semibold">Data Analyst</span> | <span className="text-cyan-400 font-semibold">Web Developer</span> | <span className="text-cyan-400 font-semibold">Problem Solver</span>
            </p>
            <p className="text-slate-400 mb-6">
              I create simple and clean digital solutions. I turn ideas into real and engaging experiences.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3 bg-indigo-600 rounded-lg"
              >
                View Work
              </button>

              <a
                href={resumeImg}
                target="_blank"
                className="px-6 py-3 border border-white rounded-lg"
              >
                Resume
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
            className="px-6 py-3 bg-gray-800 rounded-lg hover:bg-gray-700"
          >
            GitHub
          </a>

          <a 
            href="https://www.linkedin.com/in/muskaan639/" 
            target="_blank"
            className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-500"
          >
            LinkedIn
          </a>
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

          <a href="mailto:muskaansingh654@gmail.com" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition flex items-center gap-2">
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