import { motion } from 'framer-motion';
import { Briefcase, Trophy, Star } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: "Full Stack Developer Intern",
      company: "Tech Solutions Inc.",
      period: "Jan 2024 - Present",
      description: "Developing and maintaining MERN stack applications. Collaborating with cross-functional teams to design scalable backend architectures and intuitive UI.",
      icon: <Briefcase className="w-5 h-5 text-white" />,
      color: "bg-lavender"
    },
    {
      title: "First Runner-up",
      company: "Campa Cola National Hackathon",
      period: "Nov 2023",
      description: "Led a team of 4 to build an innovative e-commerce solution with advanced features like real-time tracking and personalized recommendations.",
      icon: <Trophy className="w-5 h-5 text-white" />,
      color: "bg-dusty-blue"
    },
    {
      title: "Top Performer",
      company: "Web Development Bootcamp",
      period: "Aug 2023",
      description: "Recognized as the top performer among 100+ participants for outstanding final project and quick learning ability.",
      icon: <Star className="w-5 h-5 text-white" />,
      color: "bg-light-peach"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-off-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Experience & Achievements</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-dusty-blue to-lavender mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l-2 border-gray-200 ml-4 md:ml-0 md:border-none">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 min-h-full border-l-2 border-gray-200 transform -translate-x-1/2"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group`}
              >
                {/* Timeline Icon */}
                <div className={`absolute -left-10 md:static flex items-center justify-center w-10 h-10 rounded-full border-4 border-off-white ${exp.color} shadow-sm shrink-0 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 hover:scale-110 transition-transform duration-300`}>
                  {exp.icon}
                </div>

                {/* Content Card */}
                <div className="w-full md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                  <span className="text-sm font-bold text-lavender tracking-wider uppercase mb-1 block">{exp.period}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                  <h4 className="text-md font-medium text-gray-500 mb-4">{exp.company}</h4>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
