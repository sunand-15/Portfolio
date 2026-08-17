import React from "react";
import { motion } from "motion/react";
import Avatar from "../../assets/Avatar.jpg";
import { useInView } from "react-intersection-observer";

const about = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  return (
    <div
      id="about"
      className="text-3xl md:text-4xl font-bold mb-8  text-center text-purple-500"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.5,
        }}
        className="container mx-auto px-4 text-center"
      >
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.3,
            duration: 0.5,
          }}
          className="text-3xl md:text-4xl font-bold mb-8  "
        >
          About Me
        </motion.h2>
        <motion.p
          ref={ref}
          initial={{ opacity: 0, x: 100 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{
            delay: 0.6,
            duration: 0.5,
          }}
          className="mb-12 text-shadow-gray-400 text-center"
        ></motion.p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
          <div className="w-full md:w-1/2 flex justify-center">
            <motion.img
              ref={ref}
              initial={{ opacity: 0, x: 100 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.6,
                duration: 0.5,
              }}
              src={Avatar}
              alt="Avatar"
              className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80
rounded-full object-cover
border-4 border-purple-500/30
shadow-[0_0_60px_rgba(168,85,247,0.25)]
transition-all duration-500
hover:scale-105
hover:border-purple-400/60
hover:shadow-[0_0_90px_rgba(168,85,247,0.4)]"
            />
          </div>
          <motion.p
            ref={ref}
            initial={{ opacity: 0, x: -100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              delay: 0.6,
              duration: 0.5,
            }}
            className="w-full md:w-1/2 text-gray-400 px-4 md:px-0 text-base sm:text-lg md:text-xl text-center md:text-left"
          >
            Highly motivated web developer with a strong technical background
            and a passion for building user-centric websites. Proficient in
            front-end and back- end technologies, eager to learn and contribute
            to a collaborative team environment. Fluent in English and Hindi.
          </motion.p>
        </div>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 100 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.6,
            duration: 0.5,
          }}
          className="flex flex-col gap-3.5  sm:flex-row justify-around items-center mt-12 space-y-6 sm:space-y-0 "
        >
          <div
            className="
group w-full rounded-2xl
border border-white/10
bg-white/[0.03]
p-6 text-center
backdrop-blur-md
transition-all duration-300
hover:-translate-y-2
hover:border-purple-500/40
hover:bg-purple-500/[0.05]
hover:shadow-[0_20px_50px_rgba(168,85,247,0.12)] "
          >
            <motion.h3 className="text-3xl md:text-8xl font-bold md:my-6 text-purple-500">
              1+
            </motion.h3>
            <motion.p
              ref={ref}
              initial={{ opacity: 0, x: -100 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.6,
                duration: 0.5,
              }}
              className="text-sm sm:text-base text-gray-300 font-[Poppins]"
            >
              Year Of Experience
            </motion.p>
          </div>

          <div
            className="
group w-full rounded-2xl
border border-white/10
bg-white/[0.03]
p-6 text-center
backdrop-blur-md
transition-all duration-300
hover:-translate-y-2
hover:border-purple-500/40
hover:bg-purple-500/[0.05]
hover:shadow-[0_20px_50px_rgba(168,85,247,0.12)]"
          >
            <h3 className="text-3xl md:text-8xl font-bold md:my-6 text-purple-500">
              0+
            </h3>
            <motion.p
              ref={ref}
              initial={{ opacity: 0, y: 100 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.6,
                duration: 0.5,
              }}
              className="text-sm sm:text-base text-gray-300 font-[Poppins]"
            >
              Overall Global Customer{" "}
            </motion.p>
          </div>

          <div
            className="
group w-full rounded-2xl
border border-white/10
bg-white/[0.03]
p-6 text-center
backdrop-blur-md
transition-all duration-300
hover:-translate-y-2
hover:border-purple-500/40
hover:bg-purple-500/[0.05]
hover:shadow-[0_20px_50px_rgba(168,85,247,0.12)]"
          >
            <h3 className="text-3xl md:text-8xl font-bold md:my-6 text-purple-500">
              10+
            </h3>
            <motion.p
              initial={{ opacity: 0, x: 100 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                delay: 0.6,
                duration: 0.5,
              }}
              className="text-sm sm:text-base text-gray-300 font-[Poppins]"
            >
              projects i have made
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default about;
