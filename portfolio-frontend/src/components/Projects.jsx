import React from 'react';
// import projectImage from '../assets/project1.png'; // Example: import your project image

const Projects = () => {
  const projectData = [
    {
      title: "Project One",
      description: "A web application that does amazing things. Built with React and Tailwind CSS, this project showcases modern UI design and state management.",
      // image: projectImage,
      image: "https://via.placeholder.com/400x250", // Placeholder image
      liveLink: "#",
      repoLink: "#",
      tags: ["React", "Tailwind CSS", "Vite"]
    },
    {
      title: "Project Two",
      description: "An e-commerce platform with a custom backend. Features include product filtering, a shopping cart, and user authentication.",
      image: "https://via.placeholder.com/400x250", // Placeholder image
      liveLink: "#",
      repoLink: "#",
      tags: ["Node.js", "Express", "MongoDB"]
    },
  ];

  return (
    <section id="projects" className="py-24">
      <h2 className="text-3xl font-bold text-lightest-slate mb-12 flex items-center">
        <span className="text-green text-2xl font-mono mr-3">02.</span>
        Some Things I’ve Built
        <span className="bg-lightest-navy h-px flex-grow ml-4"></span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-12">
        {projectData.map((project, index) => (
          <div key={index} className="bg-light-navy rounded-lg shadow-lg overflow-hidden group">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 md:col-start-2">
                <h3 className="text-green font-mono text-sm">Featured Project</h3>
                <h4 className="text-2xl font-bold text-lightest-slate hover:text-green transition-colors duration-300 mb-4">
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer">{project.title}</a>
                </h4>
                <div className="bg-lightest-navy p-6 rounded-md text-slate text-md">
                  <p>{project.description}</p>
                </div>
                <ul className="flex flex-wrap mt-4 space-x-4 font-mono text-sm text-light-slate">
                  {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="mt-6 flex items-center space-x-4">
                  <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="text-light-slate hover:text-green transition-colors duration-300">
                    {/* GitHub Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><title>GitHub</title><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  </a>
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-light-slate hover:text-green transition-colors duration-300">
                     {/* External Link Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><title>External Link</title><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </a>
                </div>
              </div>
              <div className="relative md:col-start-1 md:row-start-1">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-25 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-green opacity-30 group-hover:opacity-0 transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;