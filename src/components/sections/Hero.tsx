"use client"

import { motion } from "framer-motion"
import { Mail, Download, ArrowRight } from "lucide-react"

export default function Hero() {
  const title = "Akash A"
  
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 dark:bg-accent/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/20 dark:bg-primary/20 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6 md:px-12 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-block"
        >
          <span className="bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent py-1 px-3 rounded-full text-sm font-medium tracking-wide">
            Open to Opportunities
          </span>
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Hi, I'm{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {title}
          </span>
        </h1>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-xl md:text-2xl text-foreground/80 font-medium mb-6"
        >
          MSc Information Technology Graduate | Java Full Stack Developer | Python Developer
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-muted-foreground text-lg mb-10 leading-relaxed"
        >
          Motivated IT fresher with strong foundations in Java, Spring Boot, React, Python, and SQL. 
          Passionate about building scalable full-stack applications and real-world software solutions.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a 
            href="#projects" 
            className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-full font-medium transition-colors shadow-lg shadow-primary/25"
          >
            View Projects <ArrowRight size={18} />
          </a>
          <a 
            href="/resume.pdf" 
            className="flex items-center gap-2 bg-transparent border-2 border-primary text-primary dark:border-accent dark:text-accent hover:bg-primary/5 dark:hover:bg-accent/5 px-8 py-3 rounded-full font-medium transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume <Download size={18} />
          </a>
          <a 
            href="#contact" 
            className="flex items-center gap-2 bg-muted text-foreground hover:bg-muted/80 px-8 py-3 rounded-full font-medium transition-colors sm:hidden md:flex"
          >
            Contact Me
          </a>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center gap-6"
        >
          <a href="https://github.com/akash" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary dark:hover:text-accent transition-colors" aria-label="GitHub">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
          </a>
          <a href="https://linkedin.com/in/akash" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary dark:hover:text-accent transition-colors" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="mailto:yokeshaakash123@gmail.com" className="text-muted-foreground hover:text-primary dark:hover:text-accent transition-colors" aria-label="Email">
            <Mail size={24} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
