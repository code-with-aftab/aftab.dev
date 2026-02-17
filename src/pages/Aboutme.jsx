import React from "react";
import { Github, Linkedin, Globe } from "lucide-react";

const Aboutme = () => {
  return (
    <div className="mx-auto px-4 py-10 max-w-5xl">
      <div className="md:flex md:items-start md:gap-8 mb-8">
        {/* Profile Image Section */}
        <div className="flex-shrink-0 mb-6 md:mb-0 flex flex-col items-start">
          <img
            src="/aftab.jpeg"
            className="w-44 h-54 object-cover rounded-lg shadow-md border-2 border-primary-foreground"
            alt="Mohd Aftab"
          />

          {/* Social Links */}
          <div className="mt-4 hidden md:block space-y-2 text-center">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground hover:underline"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground hover:underline"
            >
              <Github size={18} /> GitHub
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground hover:underline"
            >
              <Globe size={18} /> Portfolio
            </a>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-primary-foreground mb-2">
            Mohd Aftab
          </h1>
          <p className="text-lg text-muted-foreground mb-4">
            Technical Content Writer & Social Media Content Creator
          </p>

          <p className="text-lg mb-4">
            I specialize in creating structured technical blogs, LinkedIn
            posts, and educational social media content focused on technology
            and digital tools. My goal is to simplify complex concepts and make
            them accessible and engaging for learners and professionals.
          </p>

          <p className="text-lg mb-4">
            I design clean, modern social media creatives using Canva and build
            educational carousels, short-form scripts, and UI-focused content
            that supports audience growth and brand positioning.
          </p>

          <p className="text-lg mb-4">
            Alongside content creation, I explore full-stack development
            projects to maintain hands-on experience with modern web
            technologies and better understand the topics I write about.
          </p>

          <p className="text-lg mb-4">
            I focus on clarity, research-backed writing, visual consistency, and
            delivering value-driven content that helps brands and individuals
            grow their online presence.
          </p>

          <p className="text-lg mb-4">
            Outside of work, I enjoy studying new digital trends, experimenting
            with design formats, and continuously improving my communication and
            content strategy skills.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Aboutme;
