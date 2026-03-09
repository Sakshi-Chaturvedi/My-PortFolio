import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench } from 'lucide-react';

export default function Skills() {
  const categories = [
    {
      title: "Frontend",
      icon: <Layout className="w-6 h-6 text-lavender" />,
      skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "Redux"]
    },
    {
      title: "Backend",
      icon: <Server className="w-6 h-6 text-dusty-blue" />,
      skills: ["Node.js", "Express.js", "RESTful APIs", "Authentication", "Middleware", "Socket.io"]
    },
    {
      title: "Database",
      icon: <Database className="w-6 h-6 text-light-peach" />,
      skills: ["MongoDB", "Mongoose", "NoSQL", "Aggregation Framework", "Data Modeling"]
    },
    {
      title: "Tools & Others",
      icon: <Wrench className="w-6 h-6 text-muted-teal" />,
      skills: ["Git", "GitHub", "Vite", "Postman", "Deployment", "Vercel", "Render"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 bg-off-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-lavender/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-dusty-blue/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-dusty-blue to-lavender mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {categories.map((category, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-3 py-1.5 bg-off-white text-gray-700 text-sm font-medium rounded-lg border border-gray-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
