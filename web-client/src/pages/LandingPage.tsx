import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const handleTryDemo = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 hero-gradient"></div>
        
        {/* Diagonal Shape */}
        <div className="absolute top-0 right-0 w-1/2 h-full polygon-shape"></div>
        
        {/* Navigation */}
        <nav className={`relative z-10 px-6 py-4 transition-all duration-300 ${scrolled ? 'bg-teal-950/90 backdrop-blur-sm' : ''}`}>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-white font-bold text-2xl">TEXTIZER</div>
            
            <div className="flex items-center space-x-6">
              <button className="bg-white text-teal-900 px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-all">
                Get Started
              </button>
              <div className="flex items-center space-x-2 cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-white text-sm font-medium">Profile</span>
              </div>
            </div>
          </div>
        </nav>
        
        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-2xl text-white">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Convert Hospital Logs <span className="block">Into Structured Data</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-lg">
                Transform handwritten and scanned hospital records into clean, structured CSV and Excel files. Reduce manual data entry, minimize errors, and digitize patient logs effortlessly for faster reporting and analysis.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={handleTryDemo}
                  className="btn-white"
                >
                  Try Demo
                </button>
                <button className="btn-outline">
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
