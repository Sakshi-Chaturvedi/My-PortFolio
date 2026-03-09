import { motion } from 'framer-motion';
import { Eye, Download, FileText } from 'lucide-react';

export default function Resume() {
  const resumeUrl = "/resume.pdf";

  return (
    <section id="resume" className="py-24 bg-off-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Resume</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-dusty-blue to-lavender mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            View my qualifications, experience, and comprehensive skill set.
          </p>
        </motion.div>

        <motion.div 
          className="w-full max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 flex flex-col gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-4 text-gray-900 font-medium">
              <div className="w-12 h-12 rounded-xl bg-lavender/20 flex items-center justify-center text-lavender">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Sakshi_Chaturvedi_Resume.pdf</h3>
                <p className="text-sm text-gray-500">Document (PDF)</p>
              </div>
            </div>
            
            <div className="flex gap-4 w-full sm:w-auto">
              <a 
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 hover:border-dusty-blue transition-all shadow-sm"
              >
                <Eye className="w-4 h-4" /> View Resume
              </a>
              <a 
                href={resumeUrl}
                download
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all shadow-md shadow-gray-200"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
            </div>
          </div>

          <div className="w-full h-96 md:h-[600px] rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center relative">
            <object 
              data={resumeUrl} 
              type="application/pdf" 
              className="w-full h-full"
            >
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center text-gray-500">
                <FileText className="w-12 h-12 text-gray-300" />
                <p>Unable to display PDF inline.</p>
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="text-lavender hover:text-dusty-blue font-medium underline transition-colors">
                  Click here to open it directly.
                </a>
              </div>
            </object>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
