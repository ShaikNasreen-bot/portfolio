import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24">
      <h2 className="text-3xl font-bold text-lightest-slate mb-8 flex items-center">
        <span className="text-green text-2xl font-mono mr-3">01.</span>
        About Me
        <span className="bg-lightest-navy h-px flex-grow ml-4"></span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
        <div className="md:col-span-3 text-slate text-lg">
          <p className="mb-4">
            Hello! My name is [Your Name] and I enjoy creating things that live on the internet. My interest in web development started back in 2020 when I decided to try editing custom Tumblr themes — turns out hacking together a custom reblog button taught me a lot about HTML & CSS!
          </p>
          <p className="mb-4">
            Fast-forward to today, and I’ve had the privilege of working at an advertising agency, a start-up, a huge corporation, and a student-led design studio. My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.
          </p>
          <p className="mb-4">Here are a few technologies I’ve been working with recently:</p>
          <ul className="grid grid-cols-2 gap-2 font-mono text-sm">
            <li className="flex items-center"><span className="text-green mr-2">▹</span>JavaScript (ES6+)</li>
            <li className="flex items-center"><span className="text-green mr-2">▹</span>React</li>
            <li className="flex items-center"><span className="text-green mr-2">▹</span>Node.js</li>
            <li className="flex items-center"><span className="text-green mr-2">▹</span>Tailwind CSS</li>
            <li className="flex items-center"><span className="text-green mr-2">▹</span>Vite</li>
            <li className="flex items-center"><span className="text-green mr-2">▹</span>Firebase</li>
          </ul>
        </div>
        <div className="md:col-span-2 flex justify-center">
            {/* Replace with your photo */}
            <div className="w-64 h-64 bg-light-navy rounded-md border-2 border-green">
              <img src="https://via.placeholder.com/256" alt="Your Name" className="rounded-md w-full h-full object-cover"/>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;