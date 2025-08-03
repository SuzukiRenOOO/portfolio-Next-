'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  
  // Show first 9 projects initially, show all when "View More" is clicked
  const displayedProjects = PROJECTS.slice(0, 9);
  const hiddenProjects = PROJECTS.slice(9);

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        私のプロジェクト
      </h1>
      <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10 max-w-7xl mx-auto">
        {displayedProjects.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
        
        <AnimatePresence>
          {showAll && hiddenProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.8 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <ProjectCard
                src={project.image}
                title={project.title}
                description={project.description}
                link={project.link}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {!showAll && hiddenProjects.length > 0 && (
        <div className="mt-12">
          <button
            onClick={() => setShowAll(true)}
            className="relative group px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full text-white font-semibold text-lg shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 ease-out"
          >
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Button content */}
            <span className="relative z-10 flex items-center gap-2">
              <span className="animate-pulse">
                View More
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-bounce"
              >
                <path d="M7 13l5 5 5-5"/>
                <path d="M7 6l5 5 5-5"/>
              </svg>
            </span>
          </button>
        </div>
      )}
    </section>
  );
};
