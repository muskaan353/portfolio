import { useState, useEffect } from 'react';
import profilePhoto from '../assets/muntu.png';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Full Stack Developer | React Enthusiast | Problem Solver';

  useEffect(() => {
    if (displayedText.length < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [displayedText]);

  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center pt-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
        
        {/* Image */}
        <div className="flex justify-center">
          <div className="p-2 rounded-2xl bg-white/10 backdrop-blur-lg shadow-xl">
            <img
              src={profilePhoto}
              alt="Muskaan Singh"
              className="w-72 h-72 object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Content */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Muskaan Singh
          </h1>

          <p className="text-xl text-gray-300 mb-6">
            {displayedText}|
          </p>

          <p className="text-gray-400 mb-8">
            Crafting elegant digital solutions. I transform ideas into immersive experiences.
          </p>

          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg">
            View My Work
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;