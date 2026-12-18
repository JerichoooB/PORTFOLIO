import { Reveal } from "./Reveal";
import { ShieldCheck, Terminal, Cpu, Database } from "lucide-react";
import "../styles/AboutSection.css";
import { HangingBadge } from "./HangingBadge";
import DecryptedText from "./reactbits/DecryptedText";
import SplitText from "./reactbits/SplitText";
import SpotlightCard from "./reactbits/SpotlightCard";

export const AboutSection = ({ aboutRef }) => {
  const stats = [
    { label: "Core Stack", value: "Full-Stack & Web Sec", icon: <Cpu className="text-cyan-400" size={20} /> },
    { label: "Focus Area", value: "Pen Testing & UI", icon: <ShieldCheck className="text-purple-400" size={20} /> },
    { label: "Environment", value: "Secure Linux/Node", icon: <Terminal className="text-cyan-400" size={20} /> },
    { label: "Database", value: "SQL & Relational", icon: <Database className="text-purple-400" size={20} /> },
  ];

  return (
    <div ref={aboutRef} id="about" className="about-container flex flex-col justify-center">
      <Reveal className="section-heading"><div><p className="section-kicker"><DecryptedText text="01 / A LITTLE ABOUT ME" animateOn="view" sequential speed={40} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>/" encryptedClassName="text-cyan-600" /></p><h2><SplitText tag="span" text="The person behind the code." textAlign="left" splitType="chars" delay={22} duration={0.9} /></h2></div><p>Developer by practice.<br />Curious by nature.</p></Reveal>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
        
        <div className="lg:col-span-5 relative flex justify-center">
          <HangingBadge />
        </div>

        {/* Bio & Details Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Reveal
            className="about-bio rounded-2xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl relative overflow-hidden group shadow-[0_0_30px_rgba(0,0,0,0.5)]"
          >
            <h3 className="mb-4 font-display text-2xl font-bold text-white tracking-tight">
              Always building. Always learning.
            </h3>
            <p className="font-sans text-slate-300 leading-relaxed mb-4">
             I’m Jericho Balayog, an IT student and full-stack developer who enjoys building fast, responsive, and user-friendly web applications. I work on both frontend design and backend development, focusing on creating websites that look good and work smoothly.
            </p>
            <p className="font-sans text-slate-400 leading-relaxed">
I also have a growing interest in cybersecurity, where I explore penetration testing, email security, and database protection to better understand how applications can be made safer and more reliable.
            </p>
          </Reveal>

          {/* Stats / Metrics Grid */}
          <div className="about-stats grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.065} lift className="h-full">
                <SpotlightCard
                  spotlightColor={index % 2 ? "#b5a4cf" : "#99e4cc"}
                  intensity={0.22}
                  spotlightSize={200}
                  className="h-full backdrop-blur-md flex flex-col justify-between shadow-lg"
                  style={{ padding: "1.25rem", borderRadius: "1rem", "--spotlight-card-surface": "#111b2555", "--spotlight-card-border": "rgba(255, 255, 255, 0.1)", "--spotlight-card-shadow": "none" }}
                >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  {stat.icon}
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                    {stat.label}
                  </span>
                  <span className="font-display text-base font-bold text-white">
                    {stat.value}
                  </span>
                </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};