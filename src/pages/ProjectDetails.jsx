import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return <p className="p-10 text-center">Project not found.</p>;
  }

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <img src={project.image} alt={project.title} className="w-full h-60 object-cover rounded mb-4" />
      <h2 className="text-2xl font-bold mb-2">{project.title}</h2>
      <p className="text-gray-700 mb-4">{project.description}</p>
      <Link to="/" className="text-blue-700">← Back to Home</Link>
    </div>
  );
}

export default ProjectDetails;
