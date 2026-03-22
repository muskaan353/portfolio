const skills = [
  { name: "Java", icon: "fab fa-java", color: "text-orange-500" },
  { name: "Python", icon: "fab fa-python", color: "text-blue-500" },
  { name: "SQL", icon: "fas fa-database", color: "text-blue-600" },
  { name: "Power BI", icon: "fas fa-chart-column", color: "text-yellow-500" },
  { name: "HTML5", icon: "fab fa-html5", color: "text-orange-600" },
  { name: "CSS3", icon: "fab fa-css3-alt", color: "text-blue-400" },
  { name: "JavaScript", icon: "fab fa-js-square", color: "text-yellow-400" },
  { name: "Git", icon: "fab fa-git-alt", color: "text-red-600" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 bg-slate-950 text-white scroll-mt-24">

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-cyan-400">Skills</h2>
        <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-slate-900/50 border border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center hover:scale-105 hover:border-cyan-400 transition duration-300 shadow-lg"
          >
            <i className={`${skill.icon} text-4xl mb-4 ${skill.color}`}></i>
            <h3 className="text-lg font-semibold text-center">{skill.name}</h3>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Skills;