import { motion } from 'framer-motion';
import { BookOpen, Award, Code, GraduationCap } from 'lucide-react';

export default function About() {
  const education = [
    {
      degree: "B.Tech in Computer Science",
      school: "University Name",
      period: "2020 - 2024",
      description: "Focused on web technologies and software engineering."
    },
    {
      degree: "Higher Secondary Education",
      school: "School Name",
      period: "2018 - 2020",
      description: "Science stream with Computer Science major."
    }
  ];

  const strengths = [
    { icon: <Code className="text-lavender" />, title: "Clean Code", desc: "Writing maintainable and scalable code" },
    { icon: <Award className="text-dusty-blue" />, title: "Problem Solving", desc: "Tackling complex challenges with innovative solutions" },
    { icon: <BookOpen className="text-muted-teal" />, title: "Continuous Learning", desc: "Always exploring new technologies and best practices" }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-dusty-blue to-lavender mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile & Intro */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-off-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md flex-shrink-0 bg-gradient-to-br from-light-peach to-lavender flex items-center justify-center text-4xl font-bold text-white">
                SC
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Sakshi Chaturvedi</h3>
                <p className="text-dusty-blue font-medium mb-4">Full Stack MERN Developer</p>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  I am a passionate Full Stack Developer specializing in the MERN stack. I love building aesthetic, user-friendly, and high-performance web applications. My journey in tech is driven by curiosity and a desire to create impactful digital experiences.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {strengths.map((str, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm text-center border border-gray-50 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-off-white flex items-center justify-center mb-3">
                    {str.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{str.title}</h4>
                  <p className="text-xs text-gray-500">{str.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-off-white rounded-3xl p-8 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-lavender w-8 h-8" />
              <h3 className="text-2xl font-bold text-gray-900">Education</h3>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-dusty-blue before:to-transparent">
              {education.map((edu, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-dusty-blue text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-5 rounded-2xl shadow-sm border border-gray-50 ml-4 md:ml-0 group-hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-lavender bg-lavender/10 px-2 py-1 rounded-md">{edu.period}</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-lg">{edu.degree}</h4>
                    <p className="text-gray-500 font-medium text-sm mb-2">{edu.school}</p>
                    <p className="text-sm text-gray-600">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
