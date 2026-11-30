import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  MessageCircle,
  User,
  Code2,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const CONTACT = {
  email: "robrobine197@gmail.com",
  github: "https://github.com/robine8",
  linkedin: "https://www.linkedin.com/in/rob-l-941681375/",
  Telegram: "robpostive",
};

const CV_PATH = "/cv.pdf";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const Home = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12 sm:pt-28">
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">

        {/* Name */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl md:text-8xl font-bold mb-5 sm:mb-7 tracking-tighter"
        >
          Robera Bekele
        </motion.h1>

        {/* Main Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-2xl sm:text-4xl md:text-6xl font-bold mb-5 sm:mb-7 tracking-tighter"
        >
          I build for the web  & AI
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-7 px-2"
        >
          Computer Science student at Jimma University and aspiring Full Stack
          Developer. I build modern, responsive web applications using React,
          JavaScript, TypeScript, Node.js, and other technologies.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-5"
        >
          <a
            href={CV_PATH}
            download="Robera_Bekele_CV.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 sm:px-7 py-3 text-sm sm:text-base font-semibold text-black transition-colors hover:bg-gray-200"
          >
            <Download className="w-4 h-4 sm:w-5" />
            Download CV
          </a>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 sm:px-7 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/20"
          >
            <User className="w-4 h-4 sm:w-5" />
            About Me
          </Link>
        </motion.div>

        {/* Email */}
        <motion.button
          onClick={copyEmail}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8, delay: 0.5 }}
          className="group inline-flex items-center gap-2 mt-6 px-3 py-2 text-gray-400 transition-colors hover:text-white"
          aria-label="Copy email address"
        >
          <span className="font-mono text-sm sm:text-base">
            {CONTACT.email}
          </span>

          {copied ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4 opacity-60 group-hover:opacity-100" />
          )}
        </motion.button>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="grid grid-cols-3 gap-4 sm:gap-8 max-w-md mx-auto mt-10 sm:mt-14"
        >
          {/* GitHub */}
          <motion.a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4 }}
            className="flex flex-col items-center group"
          >
            <div className="mb-3 rounded-xl p-3 transition-colors group-hover:bg-white/5">
              <Github className="w-6 h-6 text-gray-400 transition-colors group-hover:text-white" />
            </div>

            <span className="text-base sm:text-lg font-semibold text-white">
              GitHub
            </span>

            <span className="text-xs sm:text-sm text-gray-400 mt-1">
              Projects
            </span>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4 }}
            className="flex flex-col items-center group"
          >
            <div className="mb-3 rounded-xl p-3 transition-colors group-hover:bg-white/5">
              <Linkedin className="w-6 h-6 text-gray-400 transition-colors group-hover:text-white" />
            </div>

            <span className="text-base sm:text-lg font-semibold text-white">
              LinkedIn
            </span>

            <span className="text-xs sm:text-sm text-gray-400 mt-1">
              Connect
            </span>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href={`https://wa.me/${CONTACT.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4 }}
            className="flex flex-col items-center group"
          >
            <div className="mb-3 rounded-xl p-3 transition-colors group-hover:bg-white/5">
              <MessageCircle className="w-6 h-6 text-gray-400 transition-colors group-hover:text-white" />
            </div>

            <span className="text-base sm:text-lg font-semibold text-white">
              WhatsApp
            </span>

            <span className="text-xs sm:text-sm text-gray-400 mt-1">
              Contact Me
            </span>
          </motion.a>
        </motion.div>

        {/* Small Developer Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-gray-500 text-xs sm:text-sm flex items-center justify-center gap-2"
        >
          <Code2 className="w-4 h-4" />
          <span>Building and learning every day</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;