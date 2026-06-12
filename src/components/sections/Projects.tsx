"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "FaceNet Attendance System",
    description: "AI-powered attendance system using facial recognition to automatically mark attendance.",
    tech: ["Python", "Flask", "OpenCV", "FaceNet", "MySQL"],
    category: "AI/ML",
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "Student Attendance Management System",
    description: "Web application for managing student attendance with dashboard and reports.",
    tech: ["Python", "Flask", "SQL"],
    category: "Web Dev",
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "Flight Delay Prediction",
    description: "Machine learning model that predicts flight delays based on weather and flight data.",
    tech: ["Python", "Scikit-Learn", "Flask"],
    category: "AI/ML",
    github: "#",
    demo: "#",
  },
  {
    id: 4,
    title: "Brain Stroke Segmentation (EnigmaNet)",
    description: "Deep learning model for automatic brain stroke detection and segmentation from MRI images.",
    tech: ["Python", "Deep Learning", "CNN"],
    category: "AI/ML",
    github: "#",
    demo: "#",
  }
]

export default function Projects() {
  const [filter, setFilter] = useState("All")
  const categories = ["All", "AI/ML", "Web Dev"]

  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-8"></div>
          
          {/* Filtering */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat 
                  ? "bg-primary text-primary-foreground dark:bg-accent dark:text-accent-foreground" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="glass rounded-2xl overflow-hidden group flex flex-col h-full"
              >
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-primary dark:text-accent group-hover:text-accent dark:group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
                      </a>
                      <a href={project.demo} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="text-xs font-medium px-3 py-1 bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
