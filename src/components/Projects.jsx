import { PROJECTS } from "../constants";
import ProjectCard from "./ProjectCard";

const Projects = () => (
  <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold text-white mb-10">Featured Projects</h2>
    <div className="grid md:grid-cols-2 gap-6">
      {PROJECTS.map((p, i) => <ProjectCard key={i} {...p} />)}
    </div>
  </section>
);
export default Projects;