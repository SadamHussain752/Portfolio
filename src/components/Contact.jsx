import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200);
  };
  return (
    <section id="contact" className="py-24 relative bg-black/20">
      <div className="max-w-4xl mx-auto px-6">

    
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="mt-6 text-white/60">
            Currently looking for new opportunities. My inbox is always open!
          </p>
        </div>

        
        <div className="glass-panel p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-12 items-center justify-between">

            
            <div className="w-full md:w-1/2 space-y-6">

              <h3 className="text-2xl font-bold">Let's Connect</h3>

              <p className="text-white/80">
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="space-y-4 pt-4">

              
                <a href="mailto:hello@example.com" className="flex items-center gap-4 text-white/80 hover:text-accent-primary">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  ansarisadam7788@gmail.com
                </a>

                
                <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-white/80 hover:text-accent-primary">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
                      width="20"
                      alt="GitHub"
                    />
                  </div>
                  https://github.com/SadamHussain752
                </a>

            
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-white/80 hover:text-accent-primary">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                      width="20"
                      alt="LinkedIn"
                    />
                  </div>
                  linkedin.com/in/Sadam Hussain
                </a>

              </div>
            </div>

            
            <form
              className="w-full md:w-1/2 space-y-4"
              onSubmit={handleSubmit}
            >
              {submitSuccess && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-sm animate-fade-in text-center font-medium">
                  🎉 Thank you! Your message has been sent successfully.
                </div>
              )}
              {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg text-sm animate-fade-in text-center font-medium">
                  ⚠️ {error}
                </div>
              )}

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary/50 transition-colors"
                disabled={isSubmitting}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary/50 transition-colors"
                disabled={isSubmitting}
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Message"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white resize-none focus:outline-none focus:border-accent-primary/50 transition-colors"
                disabled={isSubmitting}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-semibold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(77,124,255,0.3)] transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={18} className={isSubmitting ? 'animate-pulse' : ''} />
              </button>

            </form>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;