import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
    
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/20 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 text-center z-10 w-full">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full glass-panel text-sm font-medium text-accent-primary animate-fade-in">
          👋 Welcome to my portfolio
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up delay-100">
          Hi, I'm <span className="text-gradient">Sadam Hussain</span><br/>
          <span className="text-white/90">Software Developer</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto animate-slide-up delay-200">
          I build beautiful, responsive, and high-performance web applications. 
          Currently looking for an internship opportunity to apply my skills and grow.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-300">
          <a href="#projects" className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold hover:shadow-[0_0_20px_rgba(77,124,255,0.4)] transition-all flex items-center justify-center gap-2 group hover:-translate-y-1">
            View My Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel text-white font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2 group hover:-translate-y-1">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
