import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl"></div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-16 px-6 pt-24 lg:flex-row">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <p className="mb-3 text-lg text-gray-400">
            👋 Hello, I'm
          </p>

          <h1 className="mb-4 text-5xl font-black uppercase leading-tight md:text-7xl">
            Markinzz
            <br />
            <span className="text-gray-400">Adebayo</span>
          </h1>

          <TypeAnimation
            sequence={[
              "Full-Stack Web Developer",
              2000,
              "Frontend React Developer",
              2000,
              "Backend Node.js Developer",
              2000,
            ]}
            wrapper="h2"
            repeat={Infinity}
            className="mb-6 text-2xl font-semibold text-white md:text-3xl"
          />

          <p className="mb-10 max-w-xl text-lg leading-8 text-gray-400">
            I build modern, responsive, and high-performance web applications
            using React, Node.js, Express, and MongoDB with clean architecture
            and beautiful user experiences.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:scale-105"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white px-8 py-3 transition hover:bg-white hover:text-black"
            >
              Hire Me
            </a>
          </div>

          <div className="mt-10 flex gap-6 text-3xl">
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
              <FaGithub className="transition hover:scale-125" />
            </a>

            <a
              href="https://www.linkedin.com/in/markinzz-adebayo-307581421/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin className="transition hover:scale-125" />
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-1 items-center justify-center"
        >
          <div className="flex h-80 w-80 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_0_60px_rgba(255,255,255,0.08)] md:h-[420px] md:w-[420px]">
            <span className="text-center text-8xl">👨‍💻</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}