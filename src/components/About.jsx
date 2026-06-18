import { User, GraduationCap, Briefcase } from 'lucide-react';

const About = () => {
  const infoCards = [
    {
      icon: <User className="text-accent-primary" size={24} />,
      title: 'Experience',
      subtitle: 'Building personal projects'
    },
    {
      icon: <GraduationCap className="text-accent-primary" size={24} />,
      title: 'Education',
      subtitle: 'ADP CS '
    },
    {
      icon: <Briefcase className="text-accent-primary" size={24} />,
      title: 'Looking for',
      subtitle: 'Frontend / Fullstack Internship'
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass-panel p-8 relative group animate-slide-up delay-100">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              I am a passionate and dedicated software developer looking for an internship opportunity. I love building responsive, user-friendly, and modern web applications.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              My goal is to learn from experienced professionals, contribute to real-world projects, and continuously improve my coding skills. I am a quick learner and a team player.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-slide-up delay-200">
            {infoCards.map((card, index) => (
              <div key={index} className={`glass-panel p-6 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 ${index === 2 ? 'sm:col-span-2' : ''}`}>
                <div className="w-12 h-12 rounded-full bg-accent-primary/10 flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                <p className="text-white/60">{card.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
