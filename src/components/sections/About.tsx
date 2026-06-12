"use client"

import { motion } from "framer-motion"
import { GraduationCap, Code2, BrainCircuit } from "lucide-react"

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Education Card */}
          <motion.div variants={itemVariants} className="glass p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mb-6 text-primary dark:text-accent">
              <GraduationCap size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4">Education</h3>
            <ul className="text-muted-foreground space-y-3">
              <li>
                <strong className="text-foreground">MSc Information Technology</strong>
                <p className="text-sm">Arignar Anna Government Arts College (2023 - 2025)</p>
              </li>
              <li>
                <strong className="text-foreground">BSc Computer Science</strong>
                <p className="text-sm">Arignar Anna Government Arts College (2020 - 2023)</p>
              </li>
            </ul>
          </motion.div>

          {/* Software Dev Card */}
          <motion.div variants={itemVariants} className="glass p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-accent/10 dark:bg-accent/20 rounded-full flex items-center justify-center mb-6 text-accent">
              <Code2 size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4">Software Development</h3>
            <p className="text-muted-foreground">
              Passionate about building efficient, scalable, and user-centric software solutions. Experienced in full-stack web development using modern technologies.
            </p>
          </motion.div>

          {/* AI/ML Card */}
          <motion.div variants={itemVariants} className="glass p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mb-6 text-primary dark:text-accent">
              <BrainCircuit size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4">AI & Machine Learning</h3>
            <p className="text-muted-foreground">
              Strong interest in leveraging Artificial Intelligence and Machine Learning to solve complex problems, from facial recognition to predictive modeling.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
