import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];
}

export default function Projects() {
  const [filter, setFilter] = useState<string>('all');

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description:
        'A full-featured online store with shopping cart, payment integration, and admin dashboard.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      tags: ['React', 'Frontend'],
    },
    {
      id: 2,
      title: 'Task Management App',
      description:
        'Collaborative project management tool with real-time updates and team features.',
      technologies: ['Next.js', 'PostgreSQL', 'Prisma', 'tRPC'],
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      tags: ['React', 'Backend'],
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description:
        'Beautiful weather application with forecasts, maps, and location-based alerts.',
      technologies: ['React', 'Weather API', 'Chart.js', 'CSS3'],
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      tags: ['React', 'Design'],
    },
    {
      id: 4,
      title: 'Portfolio CMS',
      description:
        'Custom content management system for creative professionals to showcase their work.',
      technologies: ['Vue.js', 'Node.js', 'MongoDB', 'Express'],
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      tags: ['Backend', 'Design'],
    },
    {
      id: 5,
      title: 'Social Media Dashboard',
      description:
        'Analytics platform for tracking social media metrics across multiple platforms.',
      technologies: ['React', 'D3.js', 'Node.js', 'REST APIs'],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      tags: ['React', 'Backend'],
    },
    {
      id: 6,
      title: 'Fitness Tracker',
      description:
        'Mobile-first web app for tracking workouts, nutrition, and fitness goals.',
      technologies: ['React Native', 'Firebase', 'Redux', 'Chart.js'],
      image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      tags: ['React', 'Design'],
    },
  ];

  const allTags = ['all', ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A selection of my recent work showcasing various technologies and design approaches
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === tag
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tag.charAt(0).toUpperCase() + tag.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 group"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                      aria-label="View live project"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                      aria-label="View GitHub repository"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
