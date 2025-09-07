import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 text-center">
      <h2 className="text-green font-mono mb-2">03. What’s Next?</h2>
      <h3 className="text-5xl font-bold text-lightest-slate mb-4">Get In Touch</h3>
      <p className="max-w-xl mx-auto text-slate mb-8">
        Although I’m not currently looking for any new opportunities, my inbox is always open.
        Whether you have a question or just want to say hi, I’ll try my best to get back to you!
      </p>
      <a href="mailto:youremail@example.com" className="inline-block border border-green rounded-md px-8 py-4 text-green font-medium hover:bg-green hover:bg-opacity-10 transition-colors duration-300">
        Say Hello
      </a>
    </section>
  );
};

export default Contact;