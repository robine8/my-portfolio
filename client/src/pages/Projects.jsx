import project1 from "@/assets/projects_img/project-1.png";
import project2 from "@/assets/projects_img/project-2.png";
import project3 from "@/assets/projects_img/project-3.png";
import project4 from "@/assets/projects_img/project-4.png";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "ServiceHub",
    description:
      "A full-stack service marketplace platform designed to connect customers with service providers. Includes a service catalog, category-based browsing, and a structured backend for managing application data and functionality.",
    image: project1,
    github: "https://github.com/robine8/ServiceHub,",
    live: "",
    tags: [
      "React",
       "Node.js", 
       "Express",
       "MongoDB",
       "REST API",
    ],
  },
  {
    id: 2,
    title: "Ecommerce Website",
     description:
      "A full-stack e-commerce application built with separate frontend and backend components. Developed to explore online shopping workflows, application structure, and client-server communication.",

    image: project2,
    github: "https://github.com/robine8/Ecommerce",
    live: "",
    tags: [
     "JavaScript", "Frontend", "Backend", "E-Commerce", "Web Development",
    ],
  },
  {
    id: 3,
    title: "School Management System",
    description:
      "A school management system project with separate frontend and backend components. Built to organize school-related operations and explore structured application development, data management, and system integration.",
    image: project3,
    github: "https://github.com/robine8/school",
    live: "",
    tags: ["Frontend", "Backend", "Database", "Web Application"],
  },
  {
    id: 4,
    title: "Super App",
    description:
"A multi-feature application project focused on bringing different functionalities together in one platform. Designed with a modular approach to explore application development, feature organization, and user experience.",
    image: project4,
    github: "https://github.com/robine8/super-app",
    live: "",
    tags: ["App Development", "Flutter", "UI/UX", "Modular Design", "Development"],
  },
   {
    id: 5,
    title: "My Projects",
    description:
      "A full-stack development workspace containing frontend and backend components, bringing together practical coding experiments and web development work while building and improving real-world development skills.",
    image: project3,
    github: "https://github.com/robine8/my-projects",
    live: "",
    tags: ["JavaScript", "Frontend", "Backend", "Full Stack"],
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-12 gradient-text">
          Featured Projects
        </h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ScrollAnimation key={project.id}>
            <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm h-full flex flex-col">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                width={600}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-sm bg-purple-500/20 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Projects;
