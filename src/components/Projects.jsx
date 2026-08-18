import { Link } from "react-router-dom";
import projects from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="p-10 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Our Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Link to={`/projects/${project.id}`} key={project.id} className="border rounded overflow-hidden block">
            <img src={project.image} alt={project.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-bold">{project.title}</h3>
              <p className="text-blue-700 text-sm mt-1">View Details</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Projects;
