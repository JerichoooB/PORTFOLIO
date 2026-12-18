import { GraduationCap, Code2, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import DecryptedText from "./reactbits/DecryptedText";
import SplitText from "./reactbits/SplitText";
import "../styles/ExperienceSection.css";

// Edit these entries to add your school, years, internships or certifications.
const experiences = [
  {
    role: "IT Student",
    org: "Information Technology",
    period: "Present",
    desc: "Studying information technology and putting coursework into practice through personal and academic web projects.",
    icon: GraduationCap,
  },
  {
    role: "Full-Stack Developer",
    org: "Personal & academic projects",
    period: "Present",
    desc: "Built and shipped 10+ web apps, from a school management system and online shops to an offline-first study companion, using React, Node.js, PHP, PostgreSQL and MySQL.",
    icon: Code2,
  },
  {
    role: "Cybersecurity Learner",
    org: "Self-directed",
    period: "Present",
    desc: "Exploring penetration testing, email security and database protection, and built CyberVault, a hands-on security learning hub.",
    icon: ShieldCheck,
  },
];

export const ExperienceSection = ({ experienceRef }) => (
  <section ref={experienceRef} id="experience" className="experience-container" aria-labelledby="experience-heading">
    <Reveal className="section-heading">
      <div>
        <p className="section-kicker"><DecryptedText text="02 / EXPERIENCE" animateOn="view" sequential speed={40} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>/" encryptedClassName="text-cyan-600" /></p>
        <h2 id="experience-heading"><SplitText tag="span" text="Learning by building." textAlign="left" splitType="chars" delay={22} duration={0.9} /></h2>
      </div>
      <p>School, side projects,<br />and a lot of curiosity.</p>
    </Reveal>

    <ol className="experience-list">
      {experiences.map(({ role, org, period, desc, icon: Icon }, index) => (
        <Reveal as="li" key={role} delay={index * 0.07} className="experience-item">
          <span className="experience-icon" aria-hidden="true"><Icon size={20} /></span>
          <div className="experience-body">
            <div className="experience-top">
              <div>
                <h3>{role}</h3>
                <span className="experience-org">{org}</span>
              </div>
              <span className="experience-period">{period}</span>
            </div>
            <p>{desc}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  </section>
);
