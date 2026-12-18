import { useState, lazy, Suspense } from "react";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Play, Code2, Globe2, ShieldCheck } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import "../styles/ProjectsSection.css";

const ProjectPlaygroundModal = lazy(() => import("./ProjectPlaygroundModal").then((m) => ({ default: m.ProjectPlaygroundModal })));
const FILTERS = ["All", "Full-stack", "Frontend", "Security & data"];
import DecryptedText from "./reactbits/DecryptedText";
import SplitText from "./reactbits/SplitText";

function ProjectImage({ project }) {
  return <div className="project-browser"><div className="project-browser-bar"><span aria-hidden="true"><i /><i /><i /></span><span>{project.title === 'LifeOS — Personal Life' ? 'lifeos / personal workspace' : project.title === 'Clover Clothing Shop' ? 'clover / storefront' : project.title.toLowerCase()}</span><ArrowUpRight size={13} /></div><div className="project-image">{project.image ? <img src={project.image} alt={`${project.title} website preview`} loading="lazy" /> : <div className="project-cover"><ShieldCheck size={38} aria-hidden="true" /><strong>{project.title}</strong><span>CYBERSECURITY</span></div>}</div></div>;
}

export const ProjectsSection = ({ projectsRef, projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");
  const matches = project => filter === "All" || project.category === filter;
  const featuredProject = projects.find(project => project.title === 'LifeOS — Personal Life');
  const featured = featuredProject && matches(featuredProject) ? featuredProject : null;
  const others = projects.filter(project => project !== featuredProject && matches(project));
  const count = filter === "All" ? projects.length : projects.filter(matches).length;
  return (
    <section ref={projectsRef} id="projects" className="projects-container" aria-labelledby="projects-heading">
      <Reveal className="section-heading"><div><p className="section-kicker"><DecryptedText text="03 / SELECTED WORK" animateOn="view" sequential speed={40} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>/" encryptedClassName="text-cyan-600" /></p><h2 id="projects-heading"><SplitText tag="span" text="Ideas, made real." textAlign="left" splitType="chars" delay={22} duration={0.9} /></h2></div><p>A few things I’ve built.<br />Each one, a new thing learned.</p></Reveal>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {FILTERS.map(name => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}{name !== "All" && <span>{projects.filter(project => project.category === name).length}</span>}</button>)}
        <span className="project-filter-count" role="status">{count} {count === 1 ? "project" : "projects"}</span>
      </div>
      {featured && <Reveal as="article" className="featured-project" lift>
        <ProjectImage project={featured} />
        <div className="featured-project-copy"><p className="project-overline"><span /> FEATURED PROJECT</p><h3>LifeOS<span>Personal Life</span></h3><p>{featured.desc}</p><div className="project-tags">{featured.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="featured-details"><span>01 / PERSONAL WORKSPACE</span><p>Your life, a little more organized.</p></div><div className="flex flex-wrap items-center gap-x-5"><a className="project-source featured-source" href={featured.live} target="_blank" rel="noopener noreferrer"><Globe2 size={16} /> Visit LifeOS <ArrowUpRight size={17} /></a><a className="project-source mt-5" href={featured.github} target="_blank" rel="noopener noreferrer"><FaGithub size={16} /> Source code <ArrowUpRight size={17} /></a></div></div>
      </Reveal>}
      <div className="projects-grid">{others.map((project, index) => <Reveal as="article" className="project-card" key={`${filter}-${project.title}`} delay={(index % 3) * 0.075} lift>
        <ProjectImage project={project} />
        <div className="project-card-copy"><div className="project-card-title"><h3>{project.title}</h3><span>{String(index + (featured ? 2 : 1)).padStart(2, '0')}</span></div><p>{project.desc}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-card-actions">{project.github && <a className="project-source" href={project.github} target="_blank" rel="noopener noreferrer"><Code2 size={15} /> Source code <ArrowUpRight size={15} /></a>}{project.live && <a className="project-source project-live" href={project.live} target="_blank" rel="noopener noreferrer"><Globe2 size={15} /> Visit live <ArrowUpRight size={15} /></a>}{project.title === 'Memory Game' && <button className="project-demo" onClick={() => setSelectedProject(project)}><Play size={13} /> Play demo</button>}</div></div>
      </Reveal>)}</div>
      <div className="projects-endnote"><span>BUILT WITH CURIOSITY. REFINED WITH PRACTICE.</span><a href="https://github.com/JerichoooB" target="_blank" rel="noopener noreferrer">More on GitHub <ArrowUpRight size={15} /></a></div>
      {selectedProject && <Suspense fallback={null}><ProjectPlaygroundModal isOpen onClose={() => setSelectedProject(null)} project={selectedProject} /></Suspense>}
    </section>
  );
};
