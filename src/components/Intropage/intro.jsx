import React from "react";
import { motion } from "motion/react";
import introVideo from "../../assets/intro.mp4";

const Intro = ({ onEnter }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] text-white"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-100"
      >
        <source src={introVideo} type="video/mp4" />
      </video>
      {/* Purple Glow  */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative z-10 px-6 text-center">
        {/* Welcome */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 text-sm font-[Poppins] uppercase tracking-[0.4em] text-purple-200 "
        >
          Welcome to my portfolio
        </motion.p>

        {/* Animated Name */}
        <motion.h1
          initial="hidden"
          animate="visible"
          className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-8xl"
        >
          {"Sunand Sharma".split("").map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: {
                  opacity: 0,
                  x: 40,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                },
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.12,
              }}
              className={char === " " ? "inline-block w-3" : "inline-block"}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mx-auto mt-6 max-w-xl text-white-200 sm:text-lg md:mt-8 md:text-xl"
        >
          Frontend Developer • React • Tailwind CSS • MERN
        </motion.p>

        {/* Button */}
        <motion.button
          onClick={onEnter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 rounded-full border border-purple-500/40 bg-purple-500/10 px-8 py-4 font-semibold text-white shadow-[0_0_40px_rgba(168,85,247,0.2)] transition-all hover:bg-purple-600/20 hover:shadow-[0_0_60px_rgba(168,85,247,0.35)]"
        >
          Explore Portfolio →
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Intro;
