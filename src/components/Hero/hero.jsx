import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Avatar from "../../assets/Avatar.jpg";
import { Link } from "react-scroll";

const Hero = () => {
  const containerRef = useRef(null);

  // Mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth mouse movement
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [15, -15]),
    { stiffness: 150, damping: 20 }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-15, 15]),
    { stiffness: 150, damping: 20 }
  );

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const MotionLink = motion.create(Link);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen overflow-hidden bg-[#050014] text-white flex items-center justify-center px-6 py-20"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px]" />

        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-600/20 rounded-full blur-[120px]" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />
      </div>

      {/* Floating Particles */}

      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-24 left-[15%] w-4 h-4 bg-purple-400 rounded-full blur-[1px]"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          x: [0, -15, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-32 right-[15%] w-3 h-3 bg-blue-400 rounded-full"
      />

      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 right-[10%] w-2 h-2 bg-pink-400 rounded-full"
      />

      {/* Main Content */}

      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Avatar */}

        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          initial={{
            opacity: 0,
            scale: 0.5,
            y: 50,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
            type: "spring",
            stiffness: 100,
          }}
          className="relative mx-auto w-52 h-52 sm:w-60 sm:h-60 md:w-72 md:h-72"
        >

          {/* Glow behind avatar */}

          <div className="absolute inset-0 rounded-full bg-purple-500/40 blur-3xl scale-110" />

          {/* Rotating ring */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -inset-4 rounded-full border border-purple-400/40 border-dashed"
          />

          {/* Avatar */}

          <motion.img
            src={Avatar}
            alt="Sunand Sharma"
            whileHover={{
              scale: 1.05,
            }}
            transition={{
              duration: 0.3,
            }}
            className="relative w-full h-full object-cover rounded-full border-4 border-purple-500/50 shadow-[0_0_60px_rgba(168,85,247,0.45)]"
          />

          {/* Small floating badge */}

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-4 top-10 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-full shadow-xl"
          >
            <span className="text-sm text-purple-300 text-bold  font-semibold">
              ⚡ React Developer
            </span>
          </motion.div>

        </motion.div>

        {/* Heading */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 80,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.6,
          }}
          className="mt-14 text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Sunand Sharma
          </span>
        </motion.h1>

        {/* Subtitle */}

        <motion.p
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.8,
          }}
          className="mt-6 max-w-3xl mx-auto text-gray-400 text-base sm:text-lg md:text-xl leading-relaxed"
        >
          A passionate Front-End Web Developer skilled in{" "}
          <span className="text-purple-400">HTML, CSS, JavaScript</span> and{" "}
          <span className="text-blue-400">React</span>. I build clean,
          responsive and interactive websites that create meaningful digital
          experiences.
        </motion.p>

        {/* Buttons */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 1,
          }}
          className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-5"
        >

          {/* Hire Me */}

          <MotionLink
  to="contact"
  smooth={true}
  duration={700}
  offset={-70}
  whileHover={{
    scale: 1.08,
    y: -5,
    boxShadow: "0px 15px 40px rgba(168,85,247,0.4)",
  }}
  whileTap={{
    scale: 0.95,
  }}
  className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 font-semibold shadow-lg shadow-purple-500/30 cursor-pointer"
>
  Hire Me →
</MotionLink>

          {/* My Story */}

          <motion.button
            whileHover={{
              scale: 1.08,
              y: -5,
              backgroundColor: "rgba(168,85,247,0.15)",
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl font-semibold"
          >
            My Story
          </motion.button>

        </motion.div>

        {/* Tech Stack */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.3,
            duration: 1,
          }}
          className="mt-16 flex flex-wrap justify-center gap-3 cursor-pointer"
        >
          {["React", "JavaScript", "Tailwind CSS", "Node.js", "Git"].map(
            (tech, index) => (
              <motion.span
                key={tech}
                whileHover={{
                  y: -5,
                  scale: 1.05,
                }}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm text-gray-300"
              >
                {tech}
              </motion.span>
            )
          )}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;


