import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
}

const Projects = () => {
  // This would typically come from a projects data file or API
  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
      github: 'https://github.com/yourusername/ecommerce',
      demo: 'https://demo.example.com',
    },
    {
      id: 2,
      title: 'Real-Time Analytics Dashboard',
      description: 'Interactive dashboard for visualizing real-time data streams with custom chart components.',
      technologies: ['TypeScript', 'D3.js', 'WebSocket', 'Redis', 'Docker'],
      github: 'https://github.com/yourusername/analytics',
    },
    {
      id: 3,
      title: 'AI-Powered Content Generator',
      description: 'Application leveraging GPT models for automated content generation with custom fine-tuning.',
      technologies: ['Python', 'FastAPI', 'OpenAI', 'MongoDB', 'React'],
      github: 'https://github.com/yourusername/ai-content',
      demo: 'https://demo.example.com',
    },
    // Add more projects as needed
  ];

  return (
    <div className="container-custom py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">My Projects</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          A collection of projects I've worked on, showcasing various technologies and solutions
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map(project => (
          <div key={project.id} className="card group hover:shadow-xl transition-shadow">
            {/* Project Image Placeholder */}
            <div className="w-full h-48 bg-gradient-to-br from-primary-400 to-blue-600 rounded-lg mb-4" />
            
            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {project.title}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map(tech => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <Github size={20} />
                  <span>Code</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <ExternalLink size={20} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
