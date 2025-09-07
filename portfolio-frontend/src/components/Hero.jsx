import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center">
      <div className="w-full">
        <h1 className="text-green font-mono text-lg mb-4">Hi, my name is</h1>
        <h2 className="text-5xl md:text-7xl font-bold text-lightest-slate mb-4">Your Name.</h2>
        <h3 className="text-4xl md:text-6xl font-bold text-slate mb-6">I build things for the web.</h3>
        <p className="max-w-xl text-lg text-slate mb-8">
          I'm a software engineer specializing in building (and occasionally designing)
          exceptional digital experiences. Currently, I'm focused on building accessible,
          human-centered products.
        </p>
        <a href="#contact" className="border border-green rounded-md px-8 py-4 text-green font-medium hover:bg-green hover:bg-opacity-10 transition-colors duration-300">
          Get In Touch
        </a>
      </div>
    </section>
  );
};

export default Hero;