import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-dusty-blue to-lavender mb-6">
          Sakshi Chaturvedi
        </h2>
        
        <div className="flex space-x-6 mb-8">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors">
            <Github size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#1DA1F2] transition-colors">
            <Twitter size={24} />
          </a>
          <a href="mailto:contact@sakshichaturvedi.com" className="text-gray-400 hover:text-muted-teal transition-colors">
            <Mail size={24} />
          </a>
        </div>
        
        <p className="text-gray-500 text-sm">
          &copy; {currentYear} Sakshi Chaturvedi. Built with <span className="text-light-peach">♥</span>
        </p>
      </div>
    </footer>
  );
}
