import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Code,
  Rocket,
  Heart,
} from "lucide-react";

import Myimage from "./assets/myImage.jpg";
import Postman from "./assets/postman.png";
import Html from "./assets/html.png";
import Css from "./assets/css.png";
import Airbnb from "./assets/airbnb2.png";
import postList from "./assets/postList.png";
import myntra from "./assets/myntra.png";

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bubbles, setBubbles] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const newBubbles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 120 + 40,
      left: Math.random() * 100,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 5,
    }));
    setBubbles(newBubbles);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const socials = [
    { icon: Github, link: "https://github.com/basharathussain170" },
    { icon: Linkedin, link: "https://www.linkedin.com/in/basharathussain170" },
    { icon: Mail, link: "mailto:basharathussain0170@gmail.com" },
  ];

  const projects = [
    {
      title: "Airbnb",
      desc: " Built a backend Airbnb clone with Node.js, Express.js, and MongoDB.Hosts can add/edit/delete homes, while users can view details and manage favorites.",
      tech: ["Node.js", "Express.js", "MongoDB", "JWT"],
      link: "https://github.com/basharathussain170/Backend-Airbnb.git",
      image: Airbnb,
    },
    {
      title: "Myntra",
      desc: "Built a Myntra clone using React and Tailwind CSS.Users can add, update, and delete products.They can also add or remove items from the cart.",
      tech: ["React", "Tailwind CSS", "Redux Toolkit"],
      link: "https://github.com/basharathussain170/All-React-Js-Projects/tree/2322ee0624af800f676008029e7dea4cd54ceed9/Myntra",
      image: myntra,
    },
    {
      title: "Post management",
      desc: "Built a Post Management website using React and Redux.Users can add, delete, and read posts seamlessly.Focused on state management, smooth UI interactions, and efficient data handling.",
      tech: ["React", "Tailwind CSS", "Redux"],
      link: "https://react-js-post-list.netlify.app/",
      image: postList,
    },
    {
      title: "Todo App",
      desc: "Built a To-Do app using React and Redux Toolkit.Users can add, edit, delete, and mark tasks as done.Focused on state management, smooth UI interactions, and task organization.",
      tech: ["React", "Tailwind css", "Context Api"],
      link: "https://github.com/basharathussain170/To-Do-App.git",
      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&h=300&fit=crop",
    },
  ];

  const technologies = [
    {
      name: "MongoDB",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      color: "from-green-500 to-green-600",
    },
    {
      name: "Express",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      color: "from-gray-400 to-gray-600",
    },
    {
      name: "React",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      color: "from-cyan-400 to-blue-500",
    },
    {
      name: "Node.js",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      color: "from-green-400 to-emerald-500",
    },
    {
      name: "JavaScript",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      color: "from-yellow-400 to-yellow-500",
    },
    {
      name: "Redux",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
      color: "from-purple-500 to-purple-600",
    },
    {
      name: "Tailwind CSS",
      logo: "https://tailwindcss.com/_next/static/media/tailwindcss-mark.d52e9897.svg",
      color: "from-cyan-400 to-teal-500",
    },
    {
      name: "Bootstrap",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Bootstrap_logo.svg/768px-Bootstrap_logo.svg.png?20210507000024",
      color: "from-purple-500 to-purple-600",
    },
    {
      name: "Git",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Postman",
      logo: Postman,
      color: "from-yellow-400 to-red-600",
    },
    {
      name: "CSS",
      logo: Css,
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Html",
      logo: Html,
      color: "from-orange-500 to-red-500",
    },
  ];

   const internships = [
    {
      role: "Web Developer Intern",
      company: "NeuroNexus Innovation",
      duration: "May 2025 - June 2025",
      description:
        "I’ve completed a Web Development internship at Neuronexus Innovation, where I worked on building and improving web applications.",
      skills: [
        "React.js",
        "Bootstrap CSS",
        "Express.js",
        "Node.js",
        "MongoDB",
        "JWT"
      ],
      icon: Code,
    },
  ];

  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMenuOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const menuVariants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
  };

  const menuItemVariants = {
    closed: { x: 50, opacity: 0 },
    open: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };
 

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden relative">
      {/* Cursor Follower */}
      <motion.div
        className="fixed w-6 h-6 rounded-full border-2 border-purple-400/50 pointer-events-none z-50 mix-blend-screen"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Animated Background Bubbles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="absolute rounded-full"
            style={{
              width: bubble.size,
              height: bubble.size,
              left: `${bubble.left}%`,
              bottom: -bubble.size,
              background: `radial-gradient(circle at 30% 30%, rgba(168, 85, 247, 0.3), rgba(236, 72, 153, 0.2))`,
            }}
            animate={{
              y: [-bubble.size, -window.innerHeight - bubble.size],
              x: [0, Math.random() * 100 - 50, 0],
              scale: [1, 1.3, 0.8, 1],
              opacity: [0, 0.7, 0.4, 0],
            }}
            transition={{
              duration: bubble.duration,
              delay: bubble.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed w-full bg-slate-950/90 backdrop-blur-2xl z-50 border-b border-purple-500/30 shadow-2xl shadow-purple-900/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.a
              href="#home"
              onClick={(e) => handleScroll(e, "home")}
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="text-purple-400 w-6 h-6" />
              <span>&lt;Basharat/&gt;</span>
            </motion.a>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {["Home", "Skills", "Projects", "Contact"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => handleScroll(e, item.toLowerCase())}
                  whileHover={{ scale: 1.1 }}
                  className="hover:text-purple-400 transition-colors font-medium relative group cursor-pointer"
                >
                  {item}
                  <motion.span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></motion.span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden relative z-50 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="text-purple-400" size={28} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="text-purple-400" size={28} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 bg-black/70 backdrop-blur-md z-40 md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />
              <motion.div
                variants={menuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="fixed right-0 top-0 h-full w-72 bg-gradient-to-br from-slate-950 via-purple-950/95 to-slate-950 z-40 md:hidden shadow-2xl shadow-purple-500/30 border-l border-purple-500/40"
              >
                <div className="flex flex-col h-full pt-24 px-8">
                  {["Home", "Skills", "Projects", "Contact"].map((item, i) => (
                    <motion.a
                      key={item}
                      custom={i}
                      variants={menuItemVariants}
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => handleScroll(e, item.toLowerCase())}
                      className="py-4 text-xl font-semibold hover:text-purple-400 transition-colors border-b border-purple-500/20 flex items-center justify-between group cursor-pointer"
                    >
                      <span>{item}</span>
                      <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                    </motion.a>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-auto mb-8 flex gap-4 justify-center"
                  >
                    {}
                    {socials.map(({ icon: Icon, link }, idx) => (
                      <motion.a
                        key={idx}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-purple-500/20 rounded-full border border-purple-500/30 hover:border-purple-400 transition-all"
                      >
                        <Icon size={20} />
                      </motion.a>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10 min-h-screen flex items-center"
      >
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Profile Image */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="mb-8 flex justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="relative"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full blur-3xl opacity-60"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
                <img
                  src={Myimage}
                  alt="Basharat Hussain — Profile"
                  loading="lazy"
                  decoding="async"
                  className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full border-4 border-purple-500/50 object-cover object-[center_35%] shadow-2xl ring-4 ring-purple-500/20 transition-transform duration-300 hover:scale-105"
                />

                {/* <img
                  src={Myimage}
                  alt="Basharat Hussain — Profile"
                  loading="lazy"
                  decoding="async"

                  className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full border-4 border-purple-500/50 object-cover shadow-2xl ring-4 ring-purple-500/20 transition-transform duration-300 hover:scale-105"
                /> */}
                <motion.div
                  className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full p-3 border-4 border-slate-950"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Code className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <span className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/40 rounded-full text-sm font-semibold text-purple-300 backdrop-blur-sm inline-flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                Open to Work – Backend / Full-Stack Developer
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              Hi, I'm{" "}
              <motion.span
                className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0%", "100%", "0%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                Basharat Hussain
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-3xl text-gray-300 mb-8 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Full Stack{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                MERN
              </span>{" "}
              Developer
            </motion.p>

            <motion.p
              className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              I have hands-on experience with HTML, CSS, JavaScript, React.js,
              Redux Toolkit, Node.js, Express.js, MongoDB, and C. I enjoy
              working on backend development the most and love building
              efficient and scalable server-side applications.
            </motion.p>

            <motion.div
              className="flex justify-center gap-4 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <motion.a
                href="#projects"
                onClick={(e) => handleScroll(e, "projects")}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(168, 85, 247, 0.7)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold shadow-lg shadow-purple-500/50 transition-all cursor-pointer flex items-center gap-2 group"
              >
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => handleScroll(e, "contact")}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(168, 85, 247, 0.2)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500/10 transition-colors cursor-pointer flex items-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/40 rounded-full text-sm font-semibold text-purple-300 backdrop-blur-sm inline-flex items-center gap-2">
                <Code className="w-4 h-4" />
                My Tech Arsenal
              </span>
            </motion.div>
            <h2 className="text-5xl sm:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Skills & Technologies
            </h2>
            <p className="text-gray-400 text-lg">
              Technologies I love working with
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
          >
            {technologies.map((tech, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{
                  scale: 1.15,
                  y: -10,
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.3 },
                }}
                className="relative group"
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${tech.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity`}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                <div className="relative bg-gradient-to-br from-slate-800/90 to-purple-900/40 p-6 rounded-2xl border border-purple-500/30 group-hover:border-purple-400/70 transition-all backdrop-blur-sm flex flex-col items-center justify-center h-40">
                  <motion.div
                    className="relative mb-3"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="w-16 h-16 object-contain filter drop-shadow-lg"
                    />
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${tech.color} rounded-full blur-xl opacity-0 group-hover:opacity-50`}
                    />
                  </motion.div>
                  <h3 className="text-sm font-bold text-center text-white group-hover:text-purple-300 transition-colors">
                    {tech.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="px-6 py-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/40 rounded-full text-sm font-semibold text-pink-300 backdrop-blur-sm inline-flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                My Work
              </span>
            </motion.div>
            <h2 className="text-5xl sm:text-7xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-400 text-lg">
              Recent projects I have worked on
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -15, scale: 1.02 }}
                className="relative group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
                <div className="relative bg-gradient-to-br from-slate-800/95 to-purple-900/50 rounded-3xl border-2 border-purple-500/40 group-hover:border-purple-400/70 transition-all overflow-hidden backdrop-blur-sm">
                  <div className="relative h-60 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.15, rotate: 2 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-purple-600/30 backdrop-blur-sm flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileHover={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="bg-white/95 p-5 rounded-full shadow-2xl"
                      >
                        <ExternalLink className="w-8 h-8 text-purple-600" />
                      </motion.div>
                    </motion.div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-3xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 mb-5 leading-relaxed text-base">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ scale: 1.15, y: -3 }}
                          className="px-4 py-2 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full text-sm border border-purple-500/50 font-medium backdrop-blur-sm"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                    <motion.a
                      href={project.link}
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-semibold text-lg"
                    >
                      View Project <ArrowRight className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Internship Section */}
      {/* Internships Section */}
      <section
        id="internships"
        className="py-20 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 rounded-full text-sm font-semibold text-cyan-300 backdrop-blur-sm inline-flex items-center gap-2">
                <Rocket className="w-4 h-4" />
                Professional Journey
              </span>
            </motion.div>
            <h2 className="text-5xl sm:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Internship Experience
            </h2>
            <p className="text-gray-400 text-lg">
              Building real-world solutions and gaining valuable experience
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8"
          >
            {internships.map((internship, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.01 }}
                className="relative group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/40 to-blue-500/40 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
                <div className="relative bg-gradient-to-br from-slate-800/95 to-blue-900/40 rounded-3xl border-2 border-cyan-500/40 group-hover:border-cyan-400/70 transition-all overflow-hidden backdrop-blur-sm">
                  {/* Company Logo/Header Section */}
                  <div className="relative h-32 overflow-hidden bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-cyan-600/20">
                    <motion.div
                      className="absolute inset-0"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      style={{
                        backgroundImage:
                          "linear-gradient(45deg, rgba(6, 182, 212, 0.1) 25%, transparent 25%, transparent 75%, rgba(6, 182, 212, 0.1) 75%, rgba(6, 182, 212, 0.1)), linear-gradient(45deg, rgba(6, 182, 212, 0.1) 25%, transparent 25%, transparent 75%, rgba(6, 182, 212, 0.1) 75%, rgba(6, 182, 212, 0.1))",
                        backgroundSize: "20px 20px",
                        backgroundPosition: "0 0, 10px 10px",
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-between px-8">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                        className="relative"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-60"
                          animate={{
                            scale: [1, 1.2, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                        <div className="relative w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/50 border-2 border-cyan-400/50">
                          <internship.icon className="w-10 h-10 text-white" />
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-right"
                      >
                        <div className="px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-500/40 backdrop-blur-sm">
                          <span className="text-cyan-300 font-semibold text-sm">
                            {internship.duration}
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8">
                    <div className="mb-6">
                      <h3 className="text-4xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 transition-all">
                        {internship.role}
                      </h3>
                      <div className="flex items-center gap-3">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg border border-cyan-500/30"
                        >
                          <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                            {internship.company}
                          </span>
                        </motion.div>
                      </div>
                    </div>

                    <div className="mb-6 p-6 bg-slate-900/50 rounded-2xl border border-cyan-500/20">
                      <p className="text-gray-300 leading-relaxed text-base">
                        {internship.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-cyan-400 mb-3 uppercase tracking-wider">
                        Technologies & Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {internship.skills.map((skill, i) => (
                          <motion.span
                            key={i}
                            whileHover={{ scale: 1.1, y: -3 }}
                            className="px-4 py-2 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full text-sm border border-cyan-500/50 font-medium backdrop-blur-sm hover:border-cyan-400 transition-colors"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Accent Line */}
                  <motion.div
                    className="h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/40 rounded-full text-sm font-semibold text-purple-300 backdrop-blur-sm inline-flex items-center gap-2">
                <Heart className="w-4 h-4" />

                <a href="mailto:basharathussain0170@gmail.com">Let's Connect</a>
              </span>
            </motion.div>
            <h2 className="text-5xl sm:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-6">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              I'm currently looking for new opportunities. Whether you have a
              question or just want to say hi, feel free to reach out!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-slate-800/80 to-purple-900/40 p-10 rounded-3xl border-2 border-purple-500/40 backdrop-blur-sm mb-8 relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <div className="relative z-10">
              <div className="flex justify-center gap-6 mb-10">
                {[
                  {
                    icon: Github,
                    link: "https://github.com/basharathussain170",
                    label: "GitHub",
                    color: "from-gray-500 to-gray-700",
                  },
                  {
                    icon: Linkedin,
                    link: "https://www.linkedin.com/in/basharathussain170",
                    label: "LinkedIn",
                    color: "from-blue-500 to-blue-700",
                  },
                  {
                    icon: Mail,
                    link: "mailto:basharathussain0170@gmail.com",
                    label: "Email",
                    color: "from-purple-500 to-pink-500",
                  },
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.link}
                    whileHover={{ scale: 1.25, y: -8 }}
                    whileTap={{ scale: 0.9 }}
                    className="group relative"
                  >
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${social.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity`}
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                    <div
                      className={`relative p-5 bg-gradient-to-br ${social.color} rounded-2xl shadow-lg`}
                    >
                      <social.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="text-center mt-12">
                <motion.a
                  href="mailto:basharathussain0170@gmail.com"
                  whileHover={{
                    scale: 1.08,
                    boxShadow: "0 0 50px rgba(168, 85, 247, 0.8)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-bold text-lg shadow-2xl shadow-purple-500/50 transition-all group"
                >
                  <Mail className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  <span>Say Hello</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 text-center border-t border-purple-500/30 relative z-10 bg-slate-950/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-gray-400 mb-4">
            © 2025 Basharat Hussain. Built with{" "}
            <span className="text-purple-400 font-semibold">React</span>,{" "}
            <span className="text-purple-400 font-semibold">Tailwind CSS</span>{" "}
            &{" "}
            <span className="text-purple-400 font-semibold">Framer Motion</span>
          </p>
          <motion.div
            className="flex justify-center gap-2 text-sm text-gray-500"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span>Made with</span>
            <motion.span
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            >
              <Heart className="w-4 h-4 text-pink-500 inline fill-current" />
            </motion.span>
            <span>in India</span>
          </motion.div>
        </motion.div>
      </footer>
    </div>
  );
}
