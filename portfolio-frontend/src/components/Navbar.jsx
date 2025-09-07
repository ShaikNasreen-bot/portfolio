import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { id: 'about', text: 'About' },
    { id: 'projects', text: 'Projects' },
    { id: 'contact', text: 'Contact' },
  ];

  return (
    <nav className="bg-light-navy sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 md:px-12 py-4">
        <div className="flex items-center justify-between">
          <div className="text-green text-2xl font-bold">
            <a href="#hero">YN</a> {/* Your Initials */}
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link, index) => (
              <a key={link.id} href={`#${link.id}`} className="text-lightest-slate hover:text-green transition-colors duration-300">
                <span className="text-green">0{index + 1}.</span> {link.text}
              </a>
            ))}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="border border-green rounded-md px-4 py-2 text-green hover:bg-green hover:bg-opacity-10 transition-colors duration-300">
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-green focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={!isOpen ? "M4 6h16M4 12h16m-7 6h7" : "M6 18L18 6M6 6l12 12"}></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-light-navy">
          <div className="flex flex-col items-center py-4 space-y-4">
            {links.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="text-lightest-slate hover:text-green transition-colors duration-300" onClick={() => setIsOpen(false)}>
                {link.text}
              </a>
            ))}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="border border-green rounded-md px-4 py-2 text-green hover:bg-green hover:bg-opacity-10 transition-colors duration-300">
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;