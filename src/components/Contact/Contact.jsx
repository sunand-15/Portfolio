import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useInView } from "framer-motion";

import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const Contact = () => {
  const containerRef = useRef();
  const formRef = useRef();

  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const isInView = useInView(containerRef, { margin: "-100px" });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    emailjs
      .sendForm(
        "service_odrsxrq",
        "template_st4zxlh",
        formRef.current,
        {
          publicKey: "XoBJ5p62ISADK5YGt",
        }
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          setError(false);
          formRef.current.reset();
        },
        (err) => {
          console.error(err);
          setLoading(false);
          setError(true);
          setSuccess(false);
        }
      );
  };

  const [loading, setLoading] = useState(false);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white px-6 py-16"
    >
       <h2 className=" text-3xl md:text-4xl font-bold mb-8  text-center text-purple-500">
          Contact Me
        </h2>
      <motion.div
        variants={variants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
      >
        {/* LEFT SIDE */}
        <motion.div variants={variants} className="space-y-6">
          <motion.h1
            variants={item}
            className="text-4xl md:text-5xl font-bold text-purple-400"
          >
            Let's Discuss Your Project
          </motion.h1>

          <motion.p variants={item} className="text-gray-400">
            Feel free to contact me for any project or collaboration.
          </motion.p>

          <motion.div variants={item} className="space-y-4">
            <div className="flex items-center gap-4">
              <a
                href="tel:+918235299356"
                className="bg-purple-500 p-3 rounded-full text-white hover:bg-purple-600 transition"
                aria-label="Call Sunand Sharma"
              >
                <FaPhone />
              </a>

              <a
                href="tel:+918235299356"
                className="hover:text-purple-500 transition-colors duration-300"
              >
                +91 8235299356
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-purple-500 p-3 rounded-full">
                <FaEnvelope />
              </div>

              <a
                href="mailto:sunandsharma2019@gmail.com"
                className="hover:text-purple-500 transition-colors duration-300"
              >
                sunandsharma2019@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-purple-500 p-3 rounded-full">
                <FaMapMarkerAlt />
              </div>
              <span>Kolkata, Behala</span>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          variants={variants}
          className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4"
        >
          <motion.input
            variants={item}
            type="text"
            name="name"
            placeholder="your name"
            className="w-full p-3 rounded-lg bg-black/40 border border-gray-600 focus:outline-none focus:border-purple-400"
          />
         <motion.input
            variants={item}
            type="text"
            name="email"
            placeholder="your email"
            className="w-full p-3 rounded-lg bg-black/40 border border-gray-600 focus:outline-none focus:border-purple-400"
          />
         <motion.input
            variants={item}
            type="text"
            name="subject"
            placeholder="Project Subject"
            className="w-full p-3 rounded-lg bg-black/40 border border-gray-600 focus:outline-none focus:border-purple-400"
          />

          <motion.select
            variants={item}
            name="project_type"
            required
            placeholder="Project Type"
            className="w-full p-3 rounded-lg bg-black/40 border border-gray-600 focus:outline-none focus:border-purple-400"
          >
            <option on value="">Select Project Type</option>
            <option value="web-development">Web Development</option>
            <option value="app-development">App Development</option>
            <option value="ui-ux-design">UI/UX Design</option>
          </motion.select>

          <motion.textarea
            variants={item}
            name="message"
            rows={5}
            required
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-black/40 border border-gray-600 focus:outline-none focus:border-purple-400"
          />

          <motion.button
            type="submit"
            variants={item}
            disabled={loading}
            whileHover={!loading ? { scale: 1.03 } : {}}
            whileTap={!loading ? { scale: 0.97 } : {}}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition p-3 rounded-lg font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send Message →"}
          </motion.button>

          {error && (
            <p className="text-red-400 text-sm">
              ❌ Something went wrong. Try again.
            </p>
          )}
          {success && (
            <p className="text-green-400 text-sm">
              ✅ Message sent successfully!
            </p>
          )}
        </motion.form>
      </motion.div>

      {/* FOOTER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView && { opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 border-t border-purple-500 pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <p>© Sunand Sharma.All Rights Reserved.</p>
        <p className="text-bold text-xl" >Sunand Sharma</p>

        <div className="flex gap-4 text-xl">
          <a href="https://www.facebook.com/reg/?entry_point=login&next=" className="hover:text-purple-400 ">
            <FaFacebook />
          </a>
          <a href="https://www.linkedin.com/in/sunand-sharma-147904373?utm_source=share_via&utm_content=profile&utm_medium=member_ios" className="hover:text-purple-400">
            <FaLinkedin />
          </a>
          <a href="https://www.instagram.com/sunand_15?igsh=bnNkZXFvOHRtYzY4&utm_source=qr" className="hover:text-purple-400">
            <FaInstagram />
          </a>
          <a href="https://twitter.com/" className="hover:text-purple-400  ">
            <FaTwitter />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;