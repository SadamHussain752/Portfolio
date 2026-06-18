import { Database, Layout, Terminal, Server } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Layout className="text-accent-primary" size={24} />,
      skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Next.js', 'Figma']
    },
    {
      title: 'Backend Development',
      icon: <Server className="text-accent-primary" size={24} />,
      skills: ['Node.js', 'Express.js', 'Python', 'RESTful APIs']
    },
    {
      title: 'Database & Tools',
      icon: <Database className="text-accent-primary" size={24} />,
      skills: ['MongoDB', 'PostgreSQL', 'Git & GitHub', 'VS Code', 'Postman']
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        
       
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full"></div>
        </div>

       
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="glass-panel p-8 hover:-translate-y-2 transition-all duration-300"
            >
              
            
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-full bg-accent-primary/10 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>

              
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent-primary/40 hover:shadow-[0_0_15px_rgba(77,124,255,0.1)] transition-all duration-300 group/item cursor-default"
                  >
                    {skill === "Figma" ? (
                      <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
                        width="14"
                        alt="Figma"
                      />
                    ) : (
                      <Terminal size={14} className="text-accent-secondary group-hover/item:text-accent-primary transition-colors duration-300" />
                    )}
                    <span className="text-sm font-medium text-white/80 group-hover/item:text-white transition-colors duration-300">{skill}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;