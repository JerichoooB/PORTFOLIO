import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import { Terminal as TerminalIcon, Volume2, VolumeX, Menu, X, ArrowRight } from "lucide-react";
import { FaReact, FaNodeJs, FaPython, FaPhp, FaJava } from "react-icons/fa";
import { SiTailwindcss, SiPostgresql, SiMysql } from "react-icons/si";

import { CustomCursor } from "./components/CustomCursor";
import { HeroSection } from "./components/HeroSection";
import { LoadingScreen } from "./components/LoadingScreen";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ExperienceSection } from "./components/ExperienceSection";
import { playClickSfx, playHoverSfx, setMuted } from "./utils/soundEffects";

import "./styles/App.css";

// Loaded only when first used, to keep the initial download small.
const MatrixRain = lazy(() => import("./components/MatrixRain").then((m) => ({ default: m.MatrixRain })));
const TerminalModal = lazy(() => import("./components/TerminalModal").then((m) => ({ default: m.TerminalModal })));

const INTRO_SEEN_KEY = "riri-intro-seen";

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Storage can be unavailable (e.g. strict privacy modes); the intro just plays again.
  }
}

function MatrixRainToggle({ active, onToggle }) {
  return <button type="button" role="switch" aria-checked={active} aria-label="Matrix rain" title={`Turn Matrix rain ${active ? 'off' : 'on'}`} className="matrix-rain-toggle" onClick={onToggle}>
    <span>Matrix rain</span><span className="matrix-toggle-state" aria-hidden="true">{active ? 'On' : 'Off'}</span><span className="matrix-toggle-track" aria-hidden="true"><span /></span>
  </button>;
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [loading, setLoading] = useState(() => !hasSeenIntro());
  const [progress, setProgress] = useState(loading ? 0 : 100);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef(null);
  const [activeSection, setActiveSection] = useState("home");
  const [matrixActive, setMatrixActive] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const [terminalLoaded, setTerminalLoaded] = useState(false);
  if (terminalOpen && !terminalLoaded) setTerminalLoaded(true);

  const goToSection = (id) => {
    const refsById = { home: homeRef, about: aboutRef, experience: experienceRef, projects: projectsRef, contact: contactRef };
    scrollToSection(refsById[id], id);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  // Global key listener for '~' to open terminal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        playClickSfx();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleAudio = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    setMuted(nextMuted);
    playClickSfx();
  };

  const smoothScrollTo = targetPosition => {
    window.scrollTo({ top: Math.max(0, targetPosition), behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  const scrollToSection = (ref, sectionName) => {
    setMobileMenuOpen(false);
    playClickSfx();
    if (sectionName === "home") {
      smoothScrollTo(0);
    } else if (ref.current) {
      const headerOffset = 90;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      smoothScrollTo(offsetPosition);
    }
    setActiveSection(sectionName);
    const hash = sectionName === "home" ? window.location.pathname : `#${sectionName}`;
    window.history.replaceState(null, "", hash);
  };

  // Jump to the section named in the URL (e.g. /#projects). Runs once the page content has mounted:
  // on first render when the intro is skipped, or after the intro's exit animation finishes.
  const jumpToHashSection = () => {
    const id = window.location.hash.slice(1);
    const target = { about: aboutRef, experience: experienceRef, projects: projectsRef, contact: contactRef }[id];
    if (!target?.current) return;
    const top = target.current.getBoundingClientRect().top + window.pageYOffset - 90;
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    setActiveSection(id);
  };

  useEffect(() => {
    if (loading) return;
    const frame = requestAnimationFrame(jumpToHashSection);
    return () => cancelAnimationFrame(frame);
    // Only on mount: when the intro plays, onExitComplete below handles it instead.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 300;

      const aboutPos = aboutRef.current ? aboutRef.current.offsetTop : 500;
      const experiencePos = experienceRef.current ? experienceRef.current.offsetTop : 900;
      const projectsPos = projectsRef.current ? projectsRef.current.offsetTop : 1200;
      const contactPos = contactRef.current ? contactRef.current.offsetTop : 2200;

      if (scrollPos >= contactPos) {
        setActiveSection("contact");
      } else if (scrollPos >= projectsPos) {
        setActiveSection("projects");
      } else if (scrollPos >= experiencePos) {
        setActiveSection("experience");
      } else if (scrollPos >= aboutPos) {
        setActiveSection("about");
      } else {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const finishIntro = () => {
    markIntroSeen();
    setLoading(false);
  };

  useEffect(() => {
    if (!loading) return;
    const started = performance.now();
    const duration = 1550;
    let frame;
    const update = (now) => {
      const elapsed = now - started;
      setProgress(Math.min(100, Math.round((elapsed / duration) * 100)));
      if (elapsed < duration) frame = requestAnimationFrame(update);
      else {
        finishIntro();
      }
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [loading]);

  const skills = [
    { name: "React", icon: <FaReact className="text-cyan-400 text-base" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-400 text-base" /> },
    { name: "Python", icon: <FaPython className="text-yellow-400 text-base" /> },
    { name: "PHP", icon: <FaPhp className="text-indigo-400 text-base" /> },
    { name: "Java", icon: <FaJava className="text-red-400 text-base" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss className="text-teal-400 text-base" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400 text-base" /> },
    { name: "MySQL", icon: <SiMysql className="text-orange-400 text-base" /> },
  ];

  const projects = [
    {
      title: "Tidal — Ocean Descent",
      category: "Frontend",
      desc: "A scroll-driven story that dives 11 km from the sunlit surface to the floor of the Mariana Trench, with hand-drawn animated SVG sea creatures, a WebGL water surface, a live depth gauge, a torch mode with hidden animals, and a generated soundscape.",
      tags: ["React", "GSAP", "Lenis", "WebGL"],
      image: "/tidal.webp",
      github: "https://github.com/JerichoooB/AWWWARDS",
      live: "https://tidal-ocean.vercel.app/"
    },
    {
      title: "The Solar System — 3D",
      category: "Frontend",
      desc: "An interactive 3D solar system using real planet imagery. All eight planets orbit the Sun, the camera flies to each one with key facts, and the scene includes 22 major moons, the asteroid belt and a glowing Sun.",
      tags: ["React", "Three.js", "React Three Fiber", "Vite"],
      image: "/solar-system.webp",
      github: "https://github.com/JerichoooB/SOLAR-SYSTEM",
      live: "https://solar-system-lake-mu.vercel.app/"
    },
    {
      title: "Coca-Cola 3D Can — Concept Ad",
      category: "Frontend",
      desc: "A fan-made, full-screen 3D ad: a floating can with condensation, ice and fizz that spins into seven flavors, with nutrition and tasting notes, food pairings, shareable flavor links and drag or phone-tilt controls.",
      tags: ["React", "Three.js", "React Three Fiber", "Vite"],
      image: "/coke.webp",
      github: "https://github.com/JerichoooB/COKE",
      live: "https://coke-3d-ad.vercel.app/"
    },
    {
      title: "Nike By You — 3D Sneaker Configurator",
      category: "Frontend",
      desc: "A fan-made concept configurator for three sneakers: colour every part in 3D, pick materials, print heel-tab text, use undo and redo, and share the design as a link or a saved image.",
      tags: ["React", "Three.js", "React Three Fiber", "Drei"],
      image: "/sneaker.webp",
      github: "https://github.com/JerichoooB/SNEAKER",
      live: "https://nike-by-you-concept.vercel.app/"
    },
    {
      title: "McLaren in 3D — Concept Showcase",
      category: "Frontend",
      desc: "A fan-made 3D showcase of eight McLarens, from the F1 to the Artura, with studio and night scenes, a camera tour including the cockpit, animated specs, scroll stories, and links that reopen the exact shot.",
      tags: ["React", "Three.js", "React Three Fiber", "Vite"],
      image: "/mclaren.webp",
      github: "https://github.com/JerichoooB/CARS",
      live: "https://mclaren-3d-concept.vercel.app/"
    },
    { 
      title: "Portfolio 1.0",
      category: "Frontend", 
      desc: "My first personal portfolio, a cyberpunk-themed site built with plain HTML, CSS and JavaScript, featuring CRT screen effects and a custom cursor.", 
      tags: ["HTML", "CSS", "JavaScript"],
      image: "/portfolio.webp",
      github: "https://github.com/JerichoooB/portfolio1.0"
    },
    { 
      title: "School Management System",
      category: "Full-stack", 
      desc: "Full-stack school management information system designed to handle student enrollment, records, and administrative database workflows.", 
      tags: ["React", "Node.js", "Tailwind CSS", "PostgreSQL"],
      image: "/school-hub.webp",
      github: "https://github.com/JerichoooB/school-system",
      live: "https://schoolhub-ri.vercel.app/"
    },
    {
      title: "Recall — School Reviewer",
      category: "Frontend",
      desc: "A local-first study companion with spaced-repetition flashcards, PDF and PowerPoint quiz generation, and progress tracking. Study data stays in the browser with offline support.",
      tags: ["React", "Tailwind CSS", "IndexedDB", "PWA"],
      image: "/school-reviewer.webp",
      github: "https://github.com/JerichoooB/SCHOOL-REVIEWER",
      live: "https://riri-recall.vercel.app/"
    },
    {
      title: "LifeOS — Personal Life",
      category: "Frontend",
      desc: "A personal workspace for tasks, diary entries, goals, habits, and budgeting, with calendar planning, local data storage, and offline PWA support.",
      tags: ["React", "Tailwind CSS", "Framer Motion", "PWA"],
      image: "/personal-life.webp",
      github: "https://github.com/JerichoooB/MY-PERSONAL-LIFE-WESBSITE",
      live: "https://ririsos.vercel.app/"
    },
    { 
      title: "SQL Database Tool",
      category: "Security & data", 
      desc: "Database query optimization and management scripts focused on relational schema design, secure querying, and data auditing.", 
      tags: ["HTML", "CSS", "SQL", "PostgreSQL", "Database"],
      image: "/sql.webp",
      github: "https://github.com/JerichoooB/sql",
      live: "https://sql-navy-three.vercel.app/"
    },
    { 
      title: "Digibag",
      category: "Full-stack", 
      desc: "Digital inventory and bag management platform featuring user authentication, item categorization, and structured asset tracking.", 
      tags: ["HTML", "CSS", "PHP", "MySQL"],
      image: "/digibag.webp",
      github: "https://github.com/JerichoooB/DIGIBAG"
    },
    { 
      title: "Clover Clothing Shop",
      category: "Full-stack",
      desc: "Fashion storefront with a responsive catalog, customer accounts, shopping bag, simulated checkout, and administrator tools for inventory and orders.",
      tags: ["React", "TailwindCSS", "Node.js", "PostgreSQL"],
      image: "/clothing-shop.webp",
      github: "https://github.com/JerichoooB/CLOTHING-SHOP",
      live: "https://clovercloth.vercel.app/"
    },
    {
      title: "Brew Haven — Coffee Shop",
      category: "Full-stack",
      desc: "A coffee shop storefront with a browsable menu, customer accounts, saved carts, pickup and dine-in ordering, and an admin dashboard for products and orders.",
      tags: ["React", "Tailwind CSS", "Express", "PostgreSQL"],
      image: "/coffee-shop.webp",
      github: "https://github.com/JerichoooB/COFFEE-SHOP",
      live: "https://ririscoffeeshop.vercel.app/"
    },
    {
      title: "SkyCast — Weather App",
      category: "Frontend",
      desc: "A responsive weather dashboard with live conditions, hourly and seven-day forecasts, worldwide city search, favorite locations, and an interactive map.",
      tags: ["React", "Tailwind CSS", "Open-Meteo", "Leaflet"],
      image: "/weather-app.webp",
      github: "https://github.com/JerichoooB/WEATHER-APP",
      live: "https://weatherapp-ri.vercel.app/"
    },
    {
      title: "Cyber Sec",
      category: "Security & data",
      desc: "CyberVault, a cybersecurity learning hub with short lessons, a searchable threat library, a hands-on lab with phishing quizzes and cipher demos, and in-browser security tools like password generators and SHA-256 hashing.",
      tags: ["React", "Tailwind CSS", "Framer Motion", "React Router"],
      github: "https://github.com/JerichoooB/Cyber-Sec",
      live: "https://cyber-sec-eight.vercel.app/"
    },
    { 
      title: "Memory Game",
      category: "Frontend", 
      desc: "Interactive web-based memory matching game built with state management, move counters, and engaging UI feedback.", 
      tags: ["React", "JavaScript", "CSS"],
      image: "/memorygame.webp",
      github: "https://github.com/JerichoooB/memorygame"
    }
  ];

  return (
    <MotionConfig reducedMotion="user">
    <div ref={homeRef} className="site-shell relative min-h-screen overflow-x-hidden bg-[#07090E] font-sans text-slate-200 selection:bg-cyan-500/30 selection:text-white">

      {/* CRT Scanline Screen Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none crt-overlay opacity-[0.04]" />

      {/* Matrix Code Rain Effect */}
      {matrixActive && <Suspense fallback={null}><MatrixRain /></Suspense>}

      <div className="site-ambient" aria-hidden="true" />

      <CustomCursor />

      {/* Terminal Modal */}
      {terminalLoaded && (
        <Suspense fallback={null}>
          <TerminalModal
            isOpen={terminalOpen}
            onClose={() => setTerminalOpen(false)}
            scrollToSection={scrollToSection}
            refs={{ aboutRef, experienceRef, projectsRef, contactRef }}
          />
        </Suspense>
      )}

      <AnimatePresence mode="wait" onExitComplete={() => requestAnimationFrame(jumpToHashSection)}>
        {loading ? (
          <LoadingScreen key="preloader" progress={progress} onSkip={finishIntro} />
        ) : (
          <div className="relative z-10 flex flex-col min-h-screen">

            {/* Fixed Navbar Header */}
            <motion.header
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="site-header fixed top-0 left-0 right-0 z-50 w-full bg-[#07090E]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4 md:py-5">
                <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <img src="/logo.svg" alt="" className="w-6 h-6" />
                  </div>
                  <span className="font-display text-2xl font-black tracking-widest text-white">RIRI<span className="text-cyan-500">.DEV</span></span>
                </motion.div>

                <nav className="hidden items-center gap-8 font-sans text-sm font-semibold tracking-wide md:flex" aria-label="Main navigation">
                  {navItems.map(({ id, label }) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={(event) => { event.preventDefault(); goToSection(id); }}
                      onMouseEnter={playHoverSfx}
                      aria-current={activeSection === id ? "page" : undefined}
                      className={`cursor-none transition-colors font-semibold relative ${
                        activeSection === id
                          ? "text-white after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-cyan-400 after:shadow-[0_0_10px_rgba(0,240,255,0.8)] after:content-['']"
                          : "text-slate-400 hover:text-cyan-300"
                      }`}
                    >
                      {label}
                    </a>
                  ))}
                </nav>

                <div className="header-actions flex items-center gap-3">
                  <div className="desktop-matrix-toggle"><MatrixRainToggle active={matrixActive} onToggle={() => { playClickSfx(); setMatrixActive(value => !value); }} /></div>

                  {/* Terminal Modal Trigger Button */}
                  <button 
                    onClick={() => { playClickSfx(); setTerminalOpen(true); }}
                    onMouseEnter={playHoverSfx}
                    title="Open Terminal (~)" aria-label="Open terminal"
                    className="cursor-none p-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-all"
                  >
                    <TerminalIcon size={18} />
                  </button>

                  {/* Audio Mute Toggle Button */}
                  <button 
                    onClick={toggleAudio}
                    onMouseEnter={playHoverSfx}
                    aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
                    title={isMuted ? "Unmute SFX" : "Mute SFX"}
                    className="cursor-none p-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-400 hover:text-white transition-all"
                  >
                    {isMuted ? <VolumeX size={18} className="text-red-400" /> : <Volume2 size={18} className="text-cyan-400" />}
                  </button>

                  <motion.button 
                    onClick={() => scrollToSection(contactRef, "contact")}
                    onMouseEnter={playHoverSfx}
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="hidden sm:inline-flex shimmer-btn relative overflow-hidden cursor-none rounded-full border border-cyan-400/50 bg-cyan-950/40 px-6 py-2.5 font-mono text-xs font-bold text-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]"
                  >
                    Hire Me
                  </motion.button>
                  <button ref={mobileMenuButton} className="mobile-menu-toggle" aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setMobileMenuOpen(open => !open)}>{mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}</button>
                </div>
              </div>
              <AnimatePresence initial={false}>
              {mobileMenuOpen && <motion.nav initial={reducedMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }} id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation" onKeyDown={event => { if (event.key === 'Escape') { setMobileMenuOpen(false); mobileMenuButton.current?.focus(); } }}>
                {navItems.map(({ id },index) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'page' : undefined} onClick={event => { event.preventDefault(); goToSection(id); mobileMenuButton.current?.focus(); }}><span>0{index+1}</span>{id}<ArrowRight size={17} /></a>)}
                <div className="mobile-effects"><span>Background effect</span><MatrixRainToggle active={matrixActive} onToggle={() => { playClickSfx(); setMatrixActive(value => !value); }} /></div>
                <p>CODE. CURIOSITY. A LITTLE PERSONALITY.</p>
              </motion.nav>}
              </AnimatePresence>
            </motion.header>

            {/* Main Content Area */}
            <motion.main
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mx-auto max-w-7xl cursor-none px-6 pt-24 pb-12 flex-grow w-full"
            >
              <HeroSection
                skills={skills}
                onProjects={() => scrollToSection(projectsRef, "projects")}
                onContact={() => scrollToSection(contactRef, "contact")}
                onTerminal={() => { playClickSfx(); setTerminalOpen(true); }}
              />

              {/* About Section Component (2nd) */}
              <AboutSection aboutRef={aboutRef} />

              <ExperienceSection experienceRef={experienceRef} />

              {/* Projects Section Component (3rd) */}
              <ProjectsSection projectsRef={projectsRef} projects={projects} />

              {/* Contact Section Component (4th) */}
              <ContactSection contactRef={contactRef} />

            </motion.main>

            {/* Footer Component */}
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}