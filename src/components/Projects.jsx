import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder, CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Library Management System",
      description: "A full-stack web application that helps manage library operations digitally including book management, user management, and borrowing records.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
      features: [
        "User authentication and authorization",
        "Book CRUD operations",
        "Issue and return book management"
      ],
      github: "#",
      live: "#",
      gradient: "from-lavender to-dusty-blue"
    },
    {
      title: "Mood Based Music Recommendation App",
      description: "An AI-powered application that detects the user's mood using facial expressions via webcam and recommends songs based on the detected emotion.",
      tags: ["React.js", "Face-api.js", "Node.js", "MongoDB"],
      features: [
        "Mood detection using face recognition",
        "Dynamic song recommendations",
        "Built-in music player"
      ],
      github: "#",
      live: "#",
      gradient: "from-dusty-blue to-light-peach"
    },
    {
      title: "MeloFlix - Movie Platform",
      description: "A React-based movie browsing platform that fetches movies from the TMDB API and allows users to explore trending films and search for movies.",
      tags: ["React.js", "TMDB API", "JavaScript", "CSS"],
      features: [
        "Browse trending movies",
        "Search functionality",
        "Movie cards with posters",
        "Movie detail pages"
      ],
      github: "#",
      live: "#",
      gradient: "from-light-peach to-muted-teal"
    },
    {
      title: "Browser-Based Windows OS Clone",
      description: "A web-based simulation of the Windows operating system interface that replicates the desktop environment including taskbar, windows, and file explorer.",
      tags: ["HTML", "CSS", "JavaScript", "React.js"],
      features: [
        "Windows-style desktop UI",
        "File explorer clone",
        "Interactive windows"
      ],
      github: "#",
      live: "#",
      gradient: "from-muted-teal to-lavender"
    },
    {
      title: "Full Stack Authentication System with Automation",
      description: "A secure authentication system with automated backend workflows for handling user signup, login, and authentication.",
      tags: ["Node.js", "Express.js", "MongoDB", "JWT"],
      features: [
        "Secure signup and login",
        "JWT authentication",
        "Password encryption",
        "Backend automation workflows"
      ],
      github: "#",
      live: "#",
      gradient: "from-lavender to-light-peach"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-dusty-blue to-lavender mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            A showcase of my recent work focusing on full-stack development, creative coding, and user experience.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {projects.map((project, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="group bg-off-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 sm:h-60 w-full relative overflow-hidden bg-gradient-to-br ${project.gradient} shrink-0`}>
                <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Folder className="w-16 h-16 text-white drop-shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300" />
                </div>
              </div>
              
              {/* Project Details */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-dusty-blue transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-6 font-medium">
                  {project.description}
                </p>

                <div className="mb-6 flex-grow">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-lavender shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-3 py-1 bg-white text-gray-600 text-xs font-semibold rounded-full border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors cursor-pointer"
                  >
                    <Github className="w-5 h-5" /> GitHub
                  </a>
                  <a 
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-lavender hover:text-dusty-blue font-medium transition-colors ml-auto cursor-pointer"
                  >
                    <ExternalLink className="w-5 h-5" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
