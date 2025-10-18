import { Code2, Palette, Zap, Users } from 'lucide-react';

export default function About() {
  const skills = [
    { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'] },
    { category: 'Backend', items: ['Node.js', 'Supabase', 'PostgreSQL', 'REST APIs'] },
    { category: 'Tools', items: ['Git', 'Vite', 'Figma', 'VS Code'] },
    { category: 'Practices', items: ['Responsive Design', 'Accessibility', 'Clean Code', 'Testing'] },
  ];

  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code',
    },
    {
      icon: Palette,
      title: 'Design First',
      description: 'Creating intuitive interfaces with attention to detail',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Building fast, optimized applications for all devices',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working effectively with teams and clients',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">My Story</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I'm a passionate frontend developer with a keen eye for design and a love for
                creating seamless user experiences. With several years of experience in web
                development, I specialize in building modern, responsive applications.
              </p>
              <p>
                My journey in tech started with a curiosity about how websites work, which
                evolved into a career dedicated to crafting digital experiences that users love.
                I believe in continuous learning and staying up-to-date with the latest technologies.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new design trends, contributing
                to open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Skills & Technologies</h3>
            <div className="space-y-4">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h4 className="font-semibold text-gray-900 mb-2">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight) => {
            const Icon = highlight.icon;
            return (
              <div
                key={highlight.title}
                className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-blue-50 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{highlight.title}</h4>
                <p className="text-sm text-gray-600">{highlight.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
