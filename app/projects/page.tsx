import { ExternalLink, Github } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Projects',
  description: 'A showcase of my recent projects and work.',
};

const projects = [
  {
    title: 'Project One',
    description: 'A modern web application built with Next.js and TypeScript. Features real-time data synchronization and a beautiful, responsive UI.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-one',
  },
  {
    title: 'Project Two',
    description: 'An interactive data visualization dashboard using D3.js and React. Transforms complex datasets into intuitive visual insights.',
    tags: ['React', 'D3.js', 'Data Viz'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-two',
  },
  {
    title: 'Project Three',
    description: 'A creative coding experiment exploring generative art and WebGL. Built with Three.js and GLSL shaders.',
    tags: ['Three.js', 'WebGL', 'GLSL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-three',
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="mx-auto max-w-reading px-6 py-16 md:py-24">
          {/* Page Header */}
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
            Projects
          </h1>
          <p className="font-body text-xl text-slate-mid max-w-2xl mb-16">
            A selection of projects I&apos;ve worked on. From web applications to creative experiments.
          </p>

          {/* Projects Grid */}
          <div className="grid gap-12">
            {projects.map((project, index) => (
              <article
                key={index}
                className="group border border-gray-200 p-8 md:p-10 hover:border-burnt-sienna transition-all hover:shadow-lg"
              >
                {/* Project Title */}
                <h2 className="font-display text-3xl font-bold mb-4 group-hover:text-burnt-sienna transition-colors">
                  {project.title}
                </h2>

                {/* Project Description */}
                <p className="font-body text-lg text-slate-mid mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-body font-medium px-3 py-1.5 rounded-full bg-gray-50 text-slate-mid border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body font-medium text-burnt-sienna hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Live
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body font-medium text-slate-mid hover:text-burnt-sienna transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
