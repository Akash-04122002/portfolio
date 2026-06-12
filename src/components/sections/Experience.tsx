"use client"

import { motion } from "framer-motion"
import { Briefcase, Award, GraduationCap } from "lucide-react"

export default function Experience() {
  const education = [
    {
      title: "MSc Information Technology",
      institution: "Arignar Anna Government Arts College",
      period: "2023 - 2025"
    },
    {
      title: "BSc Computer Science",
      institution: "Arignar Anna Government Arts College",
      period: "2020 - 2023"
    }
  ]

  const certifications = [
    "Python Programming",
    "C Programming",
    "C++ Programming",
    "TCS National Qualifier Test (79%)"
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience & Education</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-8"></div>
          
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 dark:text-green-400 px-6 py-3 rounded-full font-medium">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Open to Internship and Full-Time Opportunities
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-primary dark:text-accent" size={28} />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-accent before:to-transparent">
              {education.map((item, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary dark:bg-accent text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <Briefcase size={16} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-lg">{item.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-sm mb-2">{item.institution}</p>
                    <time className="text-xs font-medium text-primary dark:text-accent px-3 py-1 bg-primary/10 dark:bg-accent/10 rounded-full inline-block">{item.period}</time>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Award className="text-primary dark:text-accent" size={28} />
              <h3 className="text-2xl font-bold">Certifications</h3>
            </div>
            
            <div className="glass p-8 rounded-2xl h-full">
              <ul className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + (index * 0.1) }}
                    className="flex items-start gap-3 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                  >
                    <div className="mt-1 min-w-[24px]">
                      <Award size={20} className="text-accent" />
                    </div>
                    <span className="font-medium text-lg text-foreground/90">{cert}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
