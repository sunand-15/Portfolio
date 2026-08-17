import React from "react";
import { FaAppStore } from "react-icons/fa";
import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";

const service = () => {
  const serviceData = [
    {
      title: "Front-End Development",
      description: `I build fast, responsive, and clean websites using HTML, CSS, JavaScript, and React.  
I focus on user experience, performance, and modern design.`,
link :"https://www.google.com"
    },
    {
      title: " Full-Stack Development",
      description: `II develop complete web applications from frontend to backend using React, Node.js, Express, and MongoDB.
I create scalable, secure, and high-performance solutions with seamless user experiences.`,
    },
    {
      title: "MERN stack developer",
      description: `I specialize in building modern web applications using MongoDB, Express.js, React, and Node.js.
I focus on clean code, REST APIs, database management, and responsive user interfaces.`,
    },
    {
      title: "Responsibe Web Design",
      description: `I design websites that work seamlessly on mobile, tablet, and desktop. 
Every layout adapts beautifully to screen sizes.`,
    },
    {
      title: "UI/UX",
      description: `I create simple, clean, and user-friendly interfaces with a focus on usability 
and smooth interaction flow.`,
    },
    {
      title: "JavaScript Projects/logic Building",
      description: `I develop interactive web features like to-do lists, games, clocks, and dynamic 
components using JavaScript DOM.`,
    },
    {
      title: "React Components Development ",
      description: `I build reusable, scalable React components and integrate Tailwind CSS for 
modern UI styling.`,
    },
    {
      title: "API Integration",
      description: `I integrate third-party APIs into web applications—like real-time weather data 
and dynamic content fetching.`,
    },
  ];
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  return (
    <div id="service" className="text-white py-16 text-2xl font-medium">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.5,
        }}
        className="container mx-auto px-4 text-center "
      >
        <h2 className=" text-3xl md:text-4xl font-bold mb-8  text-center text-purple-500">
          Service
        </h2>
        <p className="mb-12 text-gray-400 ">
          I offer front-end development, UI design, and responsive website
          creation services. I focus on building clean, modern, and
          user-friendly digital experiences using HTML, CSS, JavaScript, and
          React.{" "}
        </p>
        <div className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {serviceData.map((service, index) => (
            <motion.div
              ref={ref}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                delay: index * 0.2,
                duration: 0.5,
              }}
              key={index}
              className="bg-[#1c1a2b] rounded-lg p-6 text-centershadow-lg  overflow-hidden hover:shadow-lg hover:shadow-purple-500 transform hover:scale-105   transition duration-300 ease-in-out"
            >
              <FaAppStore className="text-purple-500 text-4xl sm:text-5xl lg:text-6xl mb-4 mx-auto" />
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-400">
                {service.description}
              </p>
              
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default service;
