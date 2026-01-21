
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Briefcase, 
  Award,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  Terminal,
  Layers,
  Zap,
  MapPin,
  ArrowDown,
  Sun,
  Moon,
  Globe
} from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, SKILL_CATEGORIES, EDUCATIONS, CERTIFICATIONS } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const resizeObserver = new ResizeObserver(() => {
      lenis.emit('resize');
    });
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      resizeObserver.disconnect();
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  // Theme Constants
  const bgBase = theme === 'dark' ? 'bg-[#020617] text-slate-100' : 'bg-white text-slate-900';
  const navClass = isScrolled 
    ? (theme === 'dark' ? 'bg-[#020617]/90 backdrop-blur-xl' : 'bg-white/90 backdrop-blur-xl shadow-md')
    : 'bg-transparent';
  const textMuted = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  // Section-specific background colors (Ensuring distinctness in Dark Mode)
  const getSectionBg = (section: string) => {
    if (theme === 'dark') {
      switch (section) {
        case 'hero': return 'bg-[#020617]';
        case 'about': return 'bg-[#0f172a]';
        case 'experience': return 'bg-[#1e1b4b]';
        case 'skills': return 'bg-[#020617]';
        case 'education': return 'bg-[#111827]';
        default: return 'bg-[#020617]';
      }
    } else {
      switch (section) {
        case 'hero': return 'bg-slate-50';
        case 'about': return 'bg-white';
        case 'experience': return 'bg-indigo-50/50';
        case 'skills': return 'bg-white';
        case 'education': return 'bg-slate-100/50';
        default: return 'bg-white';
      }
    }
  };

  // Skill category unique styles
  const getCategoryStyles = (idx: number) => {
    const accents = [
      { border: 'hover:border-indigo-500/60', icon: 'text-indigo-500', bg: 'bg-indigo-500/10', shadow: 'hover:shadow-indigo-500/20', glow: 'group-hover:bg-indigo-500/20' },
      { border: 'hover:border-emerald-500/60', icon: 'text-emerald-500', bg: 'bg-emerald-500/10', shadow: 'hover:shadow-emerald-500/20', glow: 'group-hover:bg-emerald-500/20' },
      { border: 'hover:border-cyan-500/60', icon: 'text-cyan-500', bg: 'bg-cyan-500/10', shadow: 'hover:shadow-cyan-500/20', glow: 'group-hover:bg-cyan-500/20' },
      { border: 'hover:border-amber-500/60', icon: 'text-amber-500', bg: 'bg-amber-500/10', shadow: 'hover:shadow-amber-500/20', glow: 'group-hover:bg-amber-500/20' },
    ];
    return accents[idx % accents.length];
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(href, { offset: -80 });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 selection:bg-indigo-500/40 ${bgBase}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 py-3 md:py-4 border-none ${navClass}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            <div className="flex-1 hidden md:flex space-x-8 justify-start">
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-[10px] md:text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-indigo-500 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4 md:gap-6">
               <button 
                  onClick={toggleTheme}
                  className={`p-2 md:p-2.5 rounded-full transition-all hover:scale-110 active:scale-95 ${theme === 'dark' ? 'bg-slate-800 text-yellow-400' : 'bg-slate-200 text-slate-700 shadow-sm'}`}
               >
                 {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
               </button>

               <div className="md:hidden">
                 <button onClick={toggleMenu} className={theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}>
                   {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                 </button>
               </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center p-6 ${theme === 'dark' ? 'bg-[#020617]' : 'bg-white'}`}
          >
            <div className="space-y-8 text-center">
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block text-4xl font-black hover:text-indigo-500 uppercase tracking-tighter"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-10 flex justify-center space-x-6">
                <a href={`https://${PERSONAL_INFO.github}`} target="_blank" className="p-2 transition-transform hover:scale-110"><Github size={32} className="hover:text-indigo-500" /></a>
                <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className="p-2 transition-transform hover:scale-110"><Linkedin size={32} className="hover:text-indigo-500" /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="hero" className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-20 transition-colors duration-1000 ${getSectionBg('hero')}`}>
          <div className={`absolute inset-0 opacity-[0.03] md:opacity-[0.05] ${theme === 'dark' ? 'bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)]'} bg-[size:3rem_3rem] md:bg-[size:4rem_4rem]`}></div>
          
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[20rem] md:w-[35rem] h-[20rem] md:h-[35rem] bg-indigo-500/20 rounded-full blur-[80px] md:blur-[140px]"
          />

          <div className="max-w-7xl mx-auto px-6 text-center relative z-10 w-full">
            <motion.div variants={staggerContainer} initial="hidden" animate="visible">
              <motion.div variants={fadeInUp} className="mb-8 md:mb-12 flex flex-col items-center">
                <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black mb-4 md:mb-6 tracking-tighter uppercase leading-[0.9] break-words">
                  {PERSONAL_INFO.name}
                </h1>
                <div className={`flex flex-wrap justify-center gap-y-4 gap-x-6 md:gap-x-10 font-black uppercase text-[10px] md:text-xs tracking-[0.2em] mb-12 md:mb-16 ${textMuted}`}>
                  <motion.div whileHover={{ y: -2, color: '#6366f1' }} className="flex items-center gap-2 md:gap-3 transition-colors cursor-default">
                    <MapPin size={18} md:size={24} className="text-indigo-500 shrink-0" /> <span className="hidden sm:inline">Chennai, India</span><span className="sm:hidden">Chennai</span>
                  </motion.div>
                  <motion.a whileHover={{ y: -2, color: '#6366f1' }} href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-2 md:gap-3 transition-colors">
                    <Mail size={18} md:size={24} className="text-indigo-500 shrink-0" /> <span className="hidden sm:inline">{PERSONAL_INFO.email}</span><span className="sm:hidden">Email</span>
                  </motion.a>
                  <motion.a whileHover={{ y: -2, color: '#6366f1' }} href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className="flex items-center gap-2 md:gap-3 transition-colors">
                    <Linkedin size={18} md:size={24} className="text-indigo-500 shrink-0" /> LinkedIn
                  </motion.a>
                  <motion.a whileHover={{ y: -2, color: '#6366f1' }} href={`https://${PERSONAL_INFO.github}`} target="_blank" className="flex items-center gap-2 md:gap-3 transition-colors">
                    <Github size={18} md:size={24} className="text-indigo-500 shrink-0" /> GitHub
                  </motion.a>
                </div>
              </motion.div>
              
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 md:mb-12 leading-[1] md:leading-[0.95]">
                ARCHITECTING<br />
                <span className="text-indigo-500">
                  AGENTIC SYSTEMS
                </span>
              </motion.h2>

              <motion.p variants={fadeInUp} className={`text-base sm:text-xl md:text-3xl max-w-4xl mx-auto mb-16 md:mb-20 leading-relaxed font-medium px-4 ${textMuted}`}>
                {PERSONAL_INFO.summary}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex justify-center">
                <a 
                  href="#experience" 
                  onClick={(e) => handleNavClick(e, '#experience')}
                  className={`group relative px-8 sm:px-12 py-4 sm:py-6 rounded-full font-black text-sm sm:text-xl transition-all hover:scale-105 active:scale-95 flex items-center space-x-3 sm:space-x-4 overflow-hidden shadow-xl ${theme === 'dark' ? 'bg-white text-slate-950' : 'bg-slate-900 text-white'}`}
                >
                  <span className="relative z-10">Explore History</span>
                  <ChevronRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                </a>
              </motion.div>
            </motion.div>
          </div>

          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-2 md:gap-3 opacity-40">
            <span className="text-[10px] uppercase tracking-[0.4em] font-black">Scroll</span>
            <ArrowDown size={20} md:size={28} />
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className={`py-24 md:py-40 relative transition-colors duration-1000 ${getSectionBg('about')}`}>
          <div className="max-w-6xl mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <motion.div variants={fadeInUp} className="lg:col-span-5">
                <h2 className="text-5xl md:text-8xl font-black leading-none uppercase tracking-tighter">THE<br /><span className="text-indigo-500">MINDSET.</span></h2>
              </motion.div>
              <motion.div variants={fadeInUp} className="lg:col-span-7">
                <p className={`text-lg sm:text-2xl md:text-3xl leading-relaxed font-light mb-12 md:mb-20 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                  Designing reliable, autonomous workflows that scale. My approach blends cutting-edge NLP with robust software architecture to bridge the gap between AI research and production-grade engineering.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                    <motion.div whileHover={{ y: -8, scale: 1.02 }} className={`p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] border transition-all shadow-xl ${theme === 'dark' ? 'bg-slate-950/80 border-white/5' : 'bg-white border-slate-200'} hover:border-indigo-500/50`}>
                        <div className="text-5xl md:text-7xl font-black mb-3 text-indigo-500">3+</div>
                        <div className={`font-black uppercase text-[10px] md:text-xs tracking-[0.2em] ${textMuted}`}>Years Experience</div>
                    </motion.div>
                    <motion.div whileHover={{ y: -8, scale: 1.02 }} className={`p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] border transition-all shadow-xl ${theme === 'dark' ? 'bg-slate-950/80 border-white/5' : 'bg-white border-slate-200'} hover:border-cyan-500/50`}>
                        <div className="text-5xl md:text-7xl font-black mb-3 text-cyan-500">10+</div>
                        <div className={`font-black uppercase text-[10px] md:text-xs tracking-[0.2em] ${textMuted}`}>Production Systems</div>
                    </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className={`py-24 md:py-40 transition-colors duration-1000 ${getSectionBg('experience')}`}>
          <div className="max-w-6xl mx-auto px-6">
            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 md:mb-24 gap-6">
              <div>
                <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter">History.</h2>
                <p className={`font-black uppercase tracking-[0.2em] md:tracking-[0.4em] mt-4 md:mt-6 text-xs md:text-sm ${textMuted}`}>Professional Trajectory</p>
              </div>
              <Briefcase className="opacity-10 hidden lg:block" size={150} />
            </motion.div>

            <div className="space-y-10 md:space-y-16">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.company}
                  initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  className={`relative p-8 md:p-16 rounded-[2rem] md:rounded-[4rem] border transition-all duration-500 group shadow-lg md:shadow-2xl ${theme === 'dark' ? 'bg-[#020617] border-white/5 hover:border-indigo-500/30' : 'bg-white border-slate-200 hover:border-indigo-500/30'}`}
                >
                  <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-16">
                    <div className="flex-1 w-full">
                      <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-6 md:mb-10">
                          <span className="px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
                              {exp.period}
                          </span>
                          <span className={`text-[10px] font-black uppercase tracking-widest ${textMuted}`}>{exp.location}</span>
                      </div>
                      <h3 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 group-hover:text-indigo-500 transition-colors tracking-tight">{exp.role}</h3>
                      <p className={`text-lg md:text-3xl font-bold mono mb-10 md:mb-16 ${textMuted}`}>{exp.company}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-10">
                          {exp.points.map((point, i) => (
                          <div key={i} className={`flex gap-4 md:gap-6 p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-200'} hover:bg-indigo-500/5 hover:border-indigo-500/20 shadow-sm`}>
                              <ChevronRight size={22} className="text-indigo-500 shrink-0 mt-0.5" />
                              <p className={`text-sm md:text-lg leading-relaxed font-semibold ${theme === 'dark' ? 'text-slate-400' : 'text-slate-700'}`}>{point}</p>
                          </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className={`py-24 md:py-48 transition-colors duration-1000 ${getSectionBg('skills')}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 md:mb-32">
                <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-6xl md:text-9xl font-black leading-none uppercase tracking-tighter">
                    TECH<br /><span className="bg-gradient-to-r from-indigo-500 via-emerald-500 to-cyan-500 bg-clip-text text-transparent">STACK.</span>
                </motion.h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
              {SKILL_CATEGORIES.map((category, idx) => {
                const styles = getCategoryStyles(idx);
                return (
                  <motion.div
                    key={category.title}
                    initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                    whileHover={{ y: -15, scale: 1.02 }}
                    className={`p-10 md:p-14 rounded-[2.5rem] md:rounded-[3.5rem] border transition-all group ${theme === 'dark' ? 'bg-slate-900/40 border-white/5' : 'bg-slate-50 border-slate-200'} ${styles.border} ${styles.shadow} shadow-2xl relative overflow-hidden`}
                  >
                    <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] rounded-full transition-colors duration-500 opacity-0 group-hover:opacity-100 ${styles.glow}`}></div>
                    
                    <div className={`w-20 h-20 md:w-28 md:h-28 rounded-[2rem] flex items-center justify-center mb-10 transition-all group-hover:rotate-6 group-hover:scale-110 relative z-10 ${styles.bg} ${styles.icon}`}>
                      {idx === 0 ? <Sparkles size={40} md:size={56} /> : idx === 1 ? <Terminal size={40} md:size={56} /> : idx === 2 ? <Layers size={40} md:size={56} /> : <Globe size={40} md:size={56} />}
                    </div>
                    
                    <h3 className="text-2xl md:text-4xl font-black mb-10 uppercase tracking-tighter relative z-10">
                      {category.title}
                    </h3>
                    
                    <div className="flex flex-wrap gap-2 md:gap-3 relative z-10">
                      {category.skills.map((skill) => (
                        <span key={skill} className={`px-4 md:px-6 py-2 md:py-3 text-[9px] md:text-[11px] font-black rounded-xl border transition-all shadow-sm mono ${theme === 'dark' ? 'bg-slate-950/80 text-slate-500 border-white/5 hover:text-white hover:border-white/20' : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'} cursor-default`}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className={`py-24 md:py-48 transition-colors duration-1000 ${getSectionBg('education')}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-5">
                <h2 className="text-5xl md:text-8xl font-black mb-12 md:mb-20 uppercase tracking-tighter leading-none">LEARNING<br /><span className="text-indigo-500">PHASES.</span></h2>
                <div className="space-y-10 md:space-y-16">
                  {EDUCATIONS.map((edu) => (
                    <motion.div key={edu.degree} variants={fadeInUp} whileHover={{ x: 15 }} className={`group border-l-[6px] md:border-l-[10px] pl-8 md:pl-12 py-4 md:py-8 transition-all ${theme === 'dark' ? 'border-slate-800 hover:border-indigo-500' : 'border-slate-300 hover:border-indigo-500'}`}>
                      <div className="text-indigo-500 font-black text-[10px] md:text-xs uppercase tracking-[0.3em] mb-3 md:mb-5">{edu.period}</div>
                      <h3 className="text-2xl md:text-4xl font-black mb-2 md:mb-4 leading-tight uppercase tracking-tight">{edu.degree}</h3>
                      <p className={`text-lg md:text-2xl font-bold ${textMuted}`}>{edu.institution}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-7">
                 <h2 className="text-5xl md:text-8xl font-black mb-12 md:mb-20 text-right uppercase tracking-tighter leading-none">Certifications.</h2>
                 <div className="grid grid-cols-1 gap-8 md:gap-12">
                    {CERTIFICATIONS.map((cert) => (
                        <motion.div 
                          key={cert.name} 
                          variants={fadeInUp} 
                          whileHover={{ scale: 1.02, y: -5 }} 
                          className={`p-8 md:p-14 rounded-[2rem] md:rounded-[4rem] border flex items-center justify-between group transition-all shadow-2xl ${theme === 'dark' ? 'bg-[#020617] border-white/5 hover:border-emerald-500/40' : 'bg-white border-slate-200 hover:border-emerald-500/40'}`}
                        >
                            <div className="pr-6">
                                <h3 className="text-2xl md:text-4xl font-black mb-3 md:mb-5 group-hover:text-emerald-500 transition-colors uppercase tracking-tight">{cert.name}</h3>
                                <p className={`font-black uppercase tracking-[0.4em] text-[10px] md:text-xs ${textMuted}`}>{cert.issuer}</p>
                            </div>
                            <div className={`w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-12 shrink-0 ${theme === 'dark' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-emerald-50 text-emerald-600'}`}>
                                <Award size={40} md:size={64} />
                            </div>
                        </motion.div>
                    ))}
                 </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`py-24 md:py-40 border-t transition-colors duration-1000 ${theme === 'dark' ? 'bg-[#020617] border-white/5' : 'bg-white border-slate-200 shadow-inner'}`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-col items-center gap-12 md:gap-20">
            <div className="text-4xl sm:text-6xl font-black mono tracking-tighter uppercase">{PERSONAL_INFO.name}</div>
            <div className="flex flex-wrap gap-8 md:gap-16 items-center justify-center">
              <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className={`flex items-center gap-3 md:gap-5 font-black uppercase text-[10px] md:text-xs tracking-[0.3em] transition-all ${textMuted} hover:text-indigo-500 hover:scale-110`}>
                <Linkedin size={28} md:size={40} /> <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <a href={`https://${PERSONAL_INFO.github}`} target="_blank" className={`flex items-center gap-3 md:gap-5 font-black uppercase text-[10px] md:text-xs tracking-[0.3em] transition-all ${textMuted} hover:text-indigo-500 hover:scale-110`}>
                <Github size={28} md:size={40} /> <span className="hidden sm:inline">GitHub</span>
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className={`flex items-center gap-3 md:gap-5 font-black uppercase text-[10px] md:text-xs tracking-[0.3em] transition-all ${textMuted} hover:text-indigo-500 hover:scale-110`}>
                <Mail size={28} md:size={40} /> <span className="hidden sm:inline">Email</span>
              </a>
            </div>
            
            <div className={`h-1 w-24 md:w-40 rounded-full ${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'}`}></div>

            <div className={`text-[9px] md:text-[11px] font-black uppercase tracking-[0.4em] md:tracking-[0.8em] ${textMuted} px-4 leading-relaxed`}>
              2025 • GENAI ARCHITECT • BUILT FOR SCALE • REACT & LENIS
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' }
];

export default App;
