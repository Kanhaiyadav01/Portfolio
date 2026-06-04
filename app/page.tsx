'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import profileImage from '../src/assets/images/regenerated_image_1780588108599.jpg';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, User, Briefcase, Code, Zap, Mail, Terminal, Users, BarChart as ChartBar, 
  ExternalLink, Send, Medal, Menu, X, Phone, Twitter, Sun, Moon
} from 'lucide-react';

const SECTIONS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'skills', label: 'Skills', icon: Zap },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('hero');
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <MobileNav />
      <FloatingDock activeSection={activeSection} />
      
      <div className="flex flex-col min-h-screen pt-16 md:pt-10 max-w-4xl mx-auto w-full relative">
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden pb-40">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
          
          <footer className="mt-20 py-8 hand-border-t flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-sm font-semibold text-charcoal">© 2026 Kanhaiya Yadav</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="#" className="text-sm font-semibold text-charcoal hover:underline decoration-4 underline-offset-4">Privacy Policy</Link>
              <Link href="#" className="text-sm font-semibold text-charcoal hover:underline decoration-4 underline-offset-4">Terms of Service</Link>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}

function MobileNav() {
  return (
    <nav className="md:hidden fixed top-0 left-0 w-full z-40 bg-surface hand-border-b shadow-[0px_4px_0px_0px_color(var(--color-charcoal))] flex justify-between items-center px-4 h-16">
      <Link href="#hero" className="font-headline font-semibold text-2xl text-charcoal">Kanhaiya Yadav</Link>
      <ThemeToggle />
    </nav>
  );
}

function FloatingDock({ activeSection }: { activeSection: string }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down more than 100px
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 150, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 150, opacity: 0, x: "-50%" }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="fixed bottom-6 left-1/2 z-50 w-full max-w-fit px-4 pointer-events-none flex justify-center"
        >
          <nav 
            className="pointer-events-auto bg-surface hand-border shadow-[0px_4px_0px_0px_color(var(--color-charcoal))] px-2 md:px-3 py-2 md:py-3 rounded-[32px] flex items-center justify-center gap-1 md:gap-3 overflow-x-auto max-w-full hide-scrollbar"
          >
            {SECTIONS.filter(s => s.id !== 'contact').map((s) => (
              <DockItem key={s.id} section={s} isActive={activeSection === s.id} />
            ))}
            <div className="mx-2 w-px h-8 bg-charcoal/20"></div>
            <ThemeToggle />
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockItem({ section, isActive }: { section: typeof SECTIONS[0], isActive: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Link
      href={`#${section.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex items-center justify-center flex-shrink-0"
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
            className="absolute -top-14 bg-charcoal text-surface px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap z-50 pointer-events-none hidden md:block border-2 border-charcoal"
          >
            {section.label}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-charcoal rotate-45 border-r-2 border-b-2 border-charcoal"></div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        animate={{
          scale: isHovered ? 1.25 : isActive ? 1.05 : 1,
          y: isHovered ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className={`w-10 h-10 md:w-12 md:h-12 rounded-[16px] flex items-center justify-center transition-colors cursor-pointer ${
          isActive 
            ? 'bg-peach hand-border shadow-[2px_2px_0px_0px_color(var(--color-charcoal))]' 
            : 'bg-surface hover:bg-surface-variant border-2 border-transparent'
        }`}
      >
        <section.icon size={20} className={isActive ? 'text-charcoal' : 'text-charcoal/70'} />
      </motion.div>
    </Link>
  );
}

const SectionFade = ({ children, className, id }: any) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className={`mb-24 scroll-mt-24 ${className || ''}`}
  >
    {children}
  </motion.section>
);

function Hero() {
  return (
    <SectionFade id="hero" className="min-h-[85vh] flex flex-col justify-center gap-8 pt-8">
      <div>
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full hand-border mb-6 overflow-hidden bg-surface-variant">
          <Image 
            src={profileImage}
            alt="Kanhaiya Yadav" 
            width={128} height={128} 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
        </div>
        <h1 className="font-headline font-semibold  text-5xl md:text-6xl text-charcoal mb-4 flex items-center flex-wrap gap-x-2">
          Hey, I&apos;m Kanhaiya 
          <motion.img
            src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Hand%20gestures/Waving%20Hand.png"
            alt="Waving Hand"
            className="w-12 h-12 md:w-16 md:h-16 inline-block"
            animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ transformOrigin: "bottom right" }}
          />
        </h1>
        <p className="text-xl font-bold text-charcoal/80 max-w-2xl leading-relaxed">
          A passionate backend developer crafting robust APIs and scalable systems. I turn complex problems into elegant, hand-crafted solutions.
        </p>
      </div>
      
      <div className="flex flex-wrap gap-4">
        <Link href="#projects" className="h-12 px-6 rounded-2xl hand-border hand-shadow bg-peach text-charcoal font-semibold flex items-center justify-center hover:hand-shadow-active active:translate-y-0.5 active:translate-x-0.5 transition-all  ">
          View Projects
        </Link>
        <button className="h-12 px-6 rounded-2xl hand-border hand-shadow bg-muted-pink text-charcoal font-semibold hover:hand-shadow-active active:translate-y-0.5 active:translate-x-0.5 transition-all  ">
          Download Resume
        </button>
      </div>
      
      <div className="flex flex-wrap gap-3 mt-4">
        {['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'React.js', 'Tailwind CSS'].map(tech => (
          <span key={tech} className="h-7 px-3 rounded-lg hand-border bg-lavender text-charcoal font-bold text-xs flex items-center">{tech}</span>
        ))}
      </div>
      
      <div className="w-full h-px hand-border-b border-dashed mt-12 transform skew-y-1"></div>
    </SectionFade>
  );
}

function About() {
  return (
    <SectionFade id="about">
      <div className="bg-surface rounded-[40px] hand-border hand-shadow p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-2 h-6 bg-muted-pink rounded-full"></span>
          <h2 className="font-headline font-semibold text-3xl text-charcoal  ">About Me</h2>
        </div>
        <p className="mb-4 text-xl font-medium leading-relaxed text-charcoal/80">
          I am currently a B.Tech Computer Science and Engineering student at IILM University, maintaining a CGPA of <span className="bg-soft-yellow px-2 py-1 rounded-lg hand-border inline-block rotate-1 font-semibold shadow-[2px_2px_0px_0px_color(var(--color-charcoal))]">8.68</span>. 
          My journey in tech is driven by a deep curiosity for how things work under the hood. I specialize in backend architecture, building secure authentication systems, and optimizing database performance.
        </p>
        <p className="text-xl font-medium leading-relaxed text-charcoal/80">
          When I&apos;m not writing server-side code, you can find me exploring new system design patterns or contributing to open-source tools that make developers&apos; lives easier.
        </p>
      </div>
    </SectionFade>
  );
}

function Experience() {
  return (
    <SectionFade id="experience">
      <h2 className="font-headline font-semibold text-3xl text-charcoal mb-8">Experience</h2>
      <div className="bg-surface rounded-[40px] hand-border hand-shadow p-6 md:p-8 relative">
        <div className="absolute left-[38px] md:left-[46px] top-12 bottom-12 w-0.5 bg-charcoal"></div>
        <div className="flex flex-col gap-12">
          
          <div className="relative pl-12 md:pl-16">
            <div className="absolute left-[-6px] top-1 w-4 h-4 rounded-full bg-peach hand-border z-10"></div>
            <h3 className="font-headline font-semibold text-2xl text-charcoal">Backend Dev Intern</h3>
            <div className="text-sm font-semibold   text-charcoal/90 mb-2">Kasper Infotech • June 2025 - Aug 2025</div>
            <ul className="list-disc list-outside ml-4 text-lg font-medium text-charcoal/90 space-y-2">
              <li>Developed RESTful APIs using Node.js and Express.</li>
              <li>Implemented robust JWT-based authentication flows.</li>
              <li>Optimized database queries in MongoDB, reducing latency by 20%.</li>
            </ul>
          </div>
          
          <div className="relative pl-12 md:pl-16">
            <div className="absolute left-[-6px] top-1 w-4 h-4 rounded-full bg-peach hand-border z-10"></div>
            <h3 className="font-headline font-semibold text-2xl text-charcoal">B.Tech CSE Student</h3>
            <div className="text-sm font-semibold   text-charcoal/90 mb-2">IILM University • 2023 - 2027</div>
            <ul className="list-disc list-outside ml-4 text-lg font-medium text-charcoal/90 space-y-2">
              <li>Core subjects: Data Structures, Algorithms, DBMS, Operating Systems.</li>
              <li>Active member of the Coding Club, mentoring junior peers.</li>
            </ul>
          </div>
          
        </div>
      </div>
    </SectionFade>
  );
}

function Projects() {
  const projects = [
    {
      headerLabel: 'FULL-STACK · AI',
      title: 'AI-Powered Resume Matcher',
      desc: "Scalable backend service using Node.js and Express.js. Processes resumes against job descriptions via OpenAI API, cutting manual screening by ~50%. Features JWT auth, structured data pipelines, MongoDB query optimization (~35% faster response), and 15+ Jest-tested API endpoints. Deployed on Vercel.",
      tags: ['Node.js', 'Express.js', 'MongoDB', 'OpenAI API', 'React', 'JWT'],
      rotate: '-rotate-2',
      demoLink: 'https://wt-collage-project.vercel.app/',
      codeLink: 'https://github.com/Kanhaiyadav01/WT_Collage_project'
    },
    {
      title: 'DSA SR Tracker',
      desc: "A spaced repetition application for tracking Data Structures and Algorithms practice. Integrates OAuth for seamless login and Firebase for real-time progress syncing.",
      tags: ['Node.js', 'Firebase', 'OAuth'],
      rotate: 'rotate-1',
      demoLink: '#',
      codeLink: '#'
    }
  ];

  return (
    <SectionFade id="projects">
      <h2 className="font-headline font-semibold text-3xl text-charcoal mb-8">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="bg-surface rounded-[40px] hand-border hand-shadow p-6 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
            {p.headerLabel && (
              <div className="text-xs font-bold text-charcoal/60 uppercase tracking-widest mb-2 font-body">
                {p.headerLabel}
              </div>
            )}
            <div className={`bg-peach px-3 py-1 rounded-2xl hand-border inline-block w-max mb-4 font-headline font-bold text-xl text-charcoal transform ${p.rotate}`}>
              {p.title}
            </div>
            <p className="text-charcoal/90 text-[13px] font-medium mb-6 flex-grow font-body leading-relaxed">{p.desc}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {p.tags.map(t => (
                <span key={t} className="h-7 px-2 rounded-lg hand-border bg-lavender text-charcoal font-bold text-xs flex items-center">{t}</span>
              ))}
            </div>
            <div className="flex gap-4 mt-auto">
              <Link href={p.demoLink} target={p.demoLink !== '#' ? "_blank" : "_self"} className="flex-1 h-12 rounded-2xl hand-border hand-shadow bg-soft-green font-semibold flex items-center justify-center gap-2 hover:translate-y-1 transition-transform">
                <ExternalLink size={18} /> DEMO
              </Link>
              <Link href={p.codeLink} target={p.codeLink !== '#' ? "_blank" : "_self"} className="flex-1 h-12 rounded-2xl hand-border hand-shadow bg-surface font-semibold flex items-center justify-center gap-2 hover:translate-y-1 transition-transform">
                <Code size={18} /> CODE
              </Link>
            </div>
          </div>
        ))}
      </div>
    </SectionFade>
  );
}

function Skills() {
  return (
    <SectionFade id="skills">
      <h2 className="font-headline font-semibold text-3xl text-charcoal mb-8">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="bg-surface rounded-[40px] hand-border hand-shadow p-6">
          <h3 className="font-headline font-semibold text-2xl text-charcoal mb-6 hand-border-b border-dashed pb-2 inline-block">Technical Toolbox</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold   text-charcoal mb-2">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {['JavaScript', 'TypeScript', 'Python', 'Java'].map(t => (
                  <span key={t} className="h-7 px-2 rounded-lg hand-border bg-surface font-bold text-xs flex items-center">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold   text-charcoal mb-2">Backend</h4>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express', 'REST APIs'].map(t => (
                  <span key={t} className="h-7 px-2 rounded-lg hand-border bg-surface font-bold text-xs flex items-center">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold   text-charcoal mb-2">Databases</h4>
              <div className="flex flex-wrap gap-2">
                {['MongoDB', 'PostgreSQL', 'Redis'].map(t => (
                  <span key={t} className="h-7 px-2 rounded-lg hand-border bg-surface font-bold text-xs flex items-center">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold   text-charcoal mb-2">Tools & Concepts</h4>
              <div className="flex flex-wrap gap-2">
                {['Git', 'Docker', 'System Design'].map(t => (
                  <span key={t} className="h-7 px-2 rounded-lg hand-border bg-surface font-bold text-xs flex items-center">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-8">
          <div className="bg-surface rounded-[40px] hand-border hand-shadow p-6 flex flex-col items-center justify-center text-center h-full relative overflow-hidden">
            <svg className="absolute top-2 right-2 w-12 h-12 text-charcoal opacity-10" fill="none" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 50 Q 25 10 50 50 T 90 50" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4"></path>
            </svg>
            <h3 className="font-headline text-2xl text-charcoal mb-2">DSA Mastery</h3>
            <div className="font-headline text-5xl text-charcoal transform -rotate-2 my-4">350+</div>
            <p className="text-sm font-semibold  text-charcoal/80">Problems Solved</p>
            <p className="text-xs font-medium text-charcoal/60 mt-2">LeetCode, GeeksForGeeks & HackerRank</p>
          </div>
          
          <div className="bg-soft-yellow rounded-[40px] hand-border hand-shadow p-6 transform rotate-1 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <Medal className="text-charcoal" size={24} />
              <h3 className="font-headline font-semibold text-2xl text-charcoal">Achievement</h3>
            </div>
            <p className="font-medium text-charcoal">Smart India Hackathon (SIH) Top 5 Finalist</p>
            <p className="text-xs text-charcoal/80 mt-2">Recognized for innovative backend architecture.</p>
          </div>
        </div>
        
      </div>
    </SectionFade>
  );
}

function Contact() {
  return (
    <SectionFade id="contact">
      <h2 className="font-headline font-semibold text-3xl text-charcoal mb-8">Let&apos;s Connect</h2>
      <div className="bg-surface rounded-[40px] hand-border hand-shadow p-6 md:p-10 text-center">
        <h3 className="font-headline font-semibold text-4xl text-charcoal mb-4 ">Get In Touch</h3>
        <p className="text-charcoal/90 text-xl font-medium max-w-lg mx-auto mb-8">
          I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
        </p>
        
        <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-8 mb-10 text-sm font-semibold ">
          <div className="flex items-center justify-center gap-2">
            <Mail className="text-charcoal" size={18} />
            <a href="mailto:kanhaiyakumar25213@gmail.com" className="hover:underline decoration-2 underline-offset-4 decoration-charcoal">kanhaiyakumar25213@gmail.com</a>
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="#" className="h-12 px-6 rounded-2xl hand-border hand-shadow bg-soft-green font-semibold flex items-center justify-center gap-2 hover:translate-y-1 transition-transform  ">
            <Send size={18} /> EMAIL ME
          </Link>
          <Link href="#" className="h-12 px-6 rounded-2xl hand-border hand-shadow bg-lavender text-charcoal font-semibold flex items-center justify-center gap-2 hover:translate-y-1 transition-transform  ">
            <Users size={18} /> LINKEDIN
          </Link>
          <Link href="https://x.com/VanooseG" target="_blank" rel="noopener noreferrer" className="h-12 px-6 rounded-2xl hand-border hand-shadow bg-peach text-charcoal font-semibold flex items-center justify-center gap-2 hover:translate-y-1 transition-transform  ">
            <Twitter size={18} /> X (TWITTER)
          </Link>
          <Link href="#" className="h-12 px-6 rounded-2xl hand-border hand-shadow bg-muted-pink text-charcoal font-semibold flex items-center justify-center gap-2 hover:translate-y-1 transition-transform  ">
            <Terminal size={18} /> GITHUB
          </Link>
          <Link href="#" className="h-12 px-6 rounded-2xl hand-border hand-shadow bg-soft-yellow font-semibold flex items-center justify-center gap-2 hover:translate-y-1 transition-transform  ">
            <ChartBar size={18} /> LEETCODE
          </Link>
        </div>
      </div>
    </SectionFade>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button 
      onClick={toggleTheme}
      className="p-2 md:p-3 rounded-full hand-border bg-surface text-charcoal shadow-[0px_2px_0px_0px_color(var(--color-charcoal))] hover:bg-surface-variant hover:-translate-y-0.5 transition-all flex items-center justify-center pointer-events-auto shrink-0 z-50 w-10 h-10 md:w-12 md:h-12 border-2 border-charcoal"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <Moon size={20} className="text-charcoal" /> : <Sun size={20} className="text-charcoal" />}
    </button>
  );
}
