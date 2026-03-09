import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { ChevronDown, ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-off-white via-lavender/20 to-dusty-blue/20 animate-gradient" style={{ backgroundSize: '400% 400%' }}></div>
      
      {/* Floating Shapes */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-light-peach/30 rounded-full blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-muted-teal/20 rounded-full blur-3xl"
        animate={{ y: [0, -50, 0], x: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-lavender/30 text-gray-700 text-sm font-medium mb-6 backdrop-blur-sm border border-lavender/50">
            Welcome to my portfolio
          </span>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-dusty-blue to-lavender">Sakshi Chaturvedi</span>
        </motion.h1>

        <motion.div 
          className="text-xl md:text-3xl text-gray-600 mb-8 h-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <TypeAnimation
            sequence={[
              'Full Stack MERN Developer', 1500,
              'I build scalable web applications', 1500,
              'React.js Enthusiast', 1500,
              'Node.js Backend Specialist', 1500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="font-medium"
          />
        </motion.div>

        <motion.p 
          className="max-w-2xl text-gray-500 mb-10 text-lg sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Passionate about creating modern, aesthetic, and user-centric web experiences with clean code and innovative design.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            to="projects"
            spy={true}
            smooth={true}
            duration={500}
            offset={-70}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-all transform hover:scale-105 shadow-md shadow-gray-200 cursor-pointer"
          >
            View Projects <ArrowRight size={20} />
          </Link>
          <Link
            to="contact"
            spy={true}
            smooth={true}
            duration={500}
            offset={-70}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-full font-medium hover:bg-gray-50 hover:border-dusty-blue transition-all transform hover:scale-105 shadow-sm cursor-pointer"
          >
            Contact Me
          </Link>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Link to="about" spy={true} smooth={true} duration={500} offset={-70} className="cursor-pointer text-gray-400 hover:text-dusty-blue transition-colors">
          <ChevronDown size={32} />
        </Link>
      </motion.div>
    </section>
  );
}
