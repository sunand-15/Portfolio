import React from "react";
import { motion } from "motion/react";
import { useInView } from "react-intersection-observer";
import image2 from "../../assets/weather.jpg";
import imagemusic from "../../assets/imagemusic.jpg";
import image3 from "../../assets/digiclock.jpg";
import image4 from "../../assets/Todolist.jpg";
import ecom from "../../assets/ecom.jpg";
import virtualassistant from "../../assets/Virtualassistant.jpg";
import portfolio from "../../assets/Portfolio.jpg";
import Todolist2 from "../../assets/Todolist2.jpg";
import Cricket from "../../assets/Cricket.jpg";
import Companies from "../Companies/Companies";

const work = () => {
  const project = [
    {
      id: 1,
      title: "E-Commerce Website",
      description: `A full-stack e-commerce platform built using MongoDB, Express.js, React, and Node.js.
Features include user authentication, product management, shopping cart functionality, secure checkout, and responsive design for a seamless shopping experience.`,
      img: ecom,
      link: "https://e-com-s594.vercel.app/",
    },
    {
      id: 2,
      title: "Digital Clock &Stopwatch",
      description: `A clean and modern digital clock and stopwatch created using JavaScript DOM. 
Includes start, stop, and reset functionality with smooth UI animations`,
      img: image3,
      link: "https://sunand-15.github.io/DigitalWatch-and-StopWatch/",
    },
    {
      id: 3,
      title: "To-Do List",
      description: `A dynamic to-do list web app that allows users to add, delete, and manage tasks. 
Tasks are stored permanently using LocalStorage so they remain after page reload.`,
      img: image4,
      link: "https://sunand-15.github.io/todo-list/",
    },
    {
      id: 4,
      title: "Cricket Game",
      description: `A simple browser-based cricket game built using JavaScript logic. 
Features interactive scoring and a fun user interface created with DOM manipulation.`,
      img: Cricket,
      link: "https://cricket-g.netlify.app/",
    },
    {
      id: 5,
      title: "Ecom Website",
      description: `A responsive e-commerce frontend website with product browsing, filtering, cart management, and a modern user-friendly design built using React and Tailwind CSS.`,
      img: portfolio,
      link: "https://sunand-web.netlify.app/",
    },
    {
      id: 7,
      title: "Weather App",
      description: `A responsive weather application built using HTML, CSS, and JavaScript. 
It fetches live weather details using a real-time API and displays 
temperature, humidity, wind speed, and location data.`,
      img: image2,
      link: "https://sunand-15.github.io/weatherApp/",
    },
    {
      id: 8,
      title: "Music Player",
      description: `A responsive music player built using HTML, CSS, and JavaScript. It features play, pause, next, and previous track controls, a progress bar, song information display, and a modern user-friendly interface for an enjoyable music listening experience.`,
      img: imagemusic ,
      link: "https://sunand-15.github.io/musicPlayer/",
    },
    {
      id: 9,
      title: "Virtual Assistant",
      description: `Developed a voice-controlled virtual assistant using HTML, CSS, and JavaScript, featuring speech recognition, text-to-speech, web search, and website navigation.`,
      img: virtualassistant ,
      link: "https://sunand-ai-assistant.netlify.app/",
    },
  ];
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  return (
    <div id="work" className="py-12 ">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.5,
        }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.3,
            duration: 0.5,
          }}
          className="text-3xl md:text-4xl font-bold mb-8  text-center text-purple-500"
        >
          MY Work
        </motion.h2>
        <motion.p
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.3,
            duration: 0.5,
          }}
          className="mb-12 text-gray-400 text-center text-lg sm:text-xl md:text-2xl font-medium"
        >
          A modern and fully responsive personal portfolio website built using
          Html, Css, JavaScript, React and Tailwind CSS.
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-10">
          {project.map((project) => (
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: project.id * 0.2,
                duration: 0.5,
              }}
              key={project.id}
              className="bg-gray-900 shadow-lg rounded-lg overflow-hidden hover:shadow-lg hover:shadow-purple-500 transform hover:scale-105   transition duration-300 ease-in-out"
            >
              <img src={project.img} className="w-full h-70" />
              <div className="py-6">
                <h3 className="text-xl text-white font-semibold ">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-4 ">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-purple-500 text-purple-500 px-5 py-2 rounded-full hover:bg-purple-500 hover:text-white transition inline-block"
                >
                  Details
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.7,
            duration: 0.5,
          }}
        >
          <Companies />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default work;
