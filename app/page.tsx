"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import {
  ChevronDown,
  Mail,
  Linkedin,
  Moon,
  Sun,
  Dumbbell,
  Camera,
  PenTool,
  MapPin,
  Phone,
  Calendar,
  CheckCircle,
  ArrowUp,
} from "lucide-react"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true)
  const [activeSection, setActiveSection] = useState("hero")
  const [showScrollTop, setShowScrollTop] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 200])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])

  // Mouse tracking for hero image
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { damping: 25, stiffness: 700 }
  const imageX = useSpring(mouseX, springConfig)
  const imageY = useSpring(mouseY, springConfig)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  // Track active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "experience", "contact"]
      const scrollPosition = window.scrollY + 100

      // Show/hide scroll to top button
      setShowScrollTop(window.scrollY > 400)

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Call once to set initial state

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Mouse move handler for hero image
  const handleMouseMove = (event: React.MouseEvent) => {
    if (imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = (event.clientX - centerX) * 0.1
      const deltaY = (event.clientY - centerY) * 0.1
      mouseX.set(deltaX)
      mouseY.set(deltaY)
    }
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  const skillsWithIcons = [
    // Most Important - Testing Tools
    {
      name: "Selenium",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path
            fill="#43B02A"
            d="M19.319 8.336c-1.904 0-3.448 1.544-3.448 3.448s1.544 3.448 3.448 3.448 3.448-1.544 3.448-3.448-1.544-3.448-3.448-3.448zm-7.138 0c-1.904 0-3.448 1.544-3.448 3.448s1.544 3.448 3.448 3.448 3.448-1.544 3.448-3.448-1.544-3.448-3.448-3.448zm-7.138 0c-1.904 0-3.448 1.544-3.448 3.448s1.544 3.448 3.448 3.448 3.448-1.544 3.448-3.448-1.544-3.448-3.448-3.448z"
          />
        </svg>
      ),
      color: "from-green-500 to-green-600",
    },
    {
      name: "JIRA",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path
            fill="#0052CC"
            d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129V8.915A5.214 5.214 0 0 0 18.294 3.7V5.757a1.005 1.005 0 0 0-1.005 1.005zm5.723-5.756H11.459a5.215 5.215 0 0 0 5.215 5.214h2.129V3.158A5.214 5.214 0 0 0 24.017 0V1.005a1.005 1.005 0 0 0-1.005 1.005z"
          />
        </svg>
      ),
      color: "from-blue-600 to-blue-700",
    },
    {
      name: "Postman",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path
            fill="#FF6C37"
            d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-5.534 5.534l-.307.307-1.643-1.643.307-.307 1.643 1.643zm-2.471 2.471a.855.855 0 0 0 .593-.25l4.453-4.453.307.307.643.643c-4.389 4.376-5.18 4.418-5.996 3.753z"
          />
        </svg>
      ),
      color: "from-orange-500 to-orange-600",
    },
    {
      name: "MySQL",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path
            fill="#4479A1"
            d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H.002c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 1.72.378 3.564.433 5.53z"
          />
        </svg>
      ),
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Playwright",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <rect width="24" height="24" rx="4" fill="#2EAD33" />
          <path fill="white" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          <circle cx="12" cy="12" r="3" fill="white" />
        </svg>
      ),
      color: "from-green-600 to-emerald-600",
    },
    // CI/CD & Version Control
    {
      name: "Jenkins",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path
            fill="#D33833"
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
          />
        </svg>
      ),
      color: "from-blue-600 to-indigo-700",
    },
    {
      name: "Git",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path
            fill="#F05032"
            d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.6-.719.721-1.881.721-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"
          />
        </svg>
      ),
      color: "from-red-500 to-red-600",
    },
    // Testing Frameworks
    {
      name: "TestNG",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <circle cx="12" cy="12" r="10" fill="#25A162" />
          <path fill="white" d="M9 7l6 5-6 5V7z" />
        </svg>
      ),
      color: "from-green-500 to-emerald-600",
    },
    // Cross-browser Testing
    {
      name: "BrowserStack",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <circle cx="12" cy="12" r="10" fill="#FF6A00" />
          <path fill="white" d="M8 8h8v8H8z" />
          <path fill="#FF6A00" d="M10 10h4v4h-4z" />
        </svg>
      ),
      color: "from-orange-500 to-orange-600",
    },
    // Monitoring & Analytics
    {
      name: "Grafana",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <path fill="#F46800" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      color: "from-orange-600 to-red-600",
    },
    // File Transfer
    {
      name: "FileZilla",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <rect width="24" height="24" rx="4" fill="#BF0000" />
          <path fill="white" d="M6 8h12v2H6zm0 4h12v2H6zm0 4h8v2H6z" />
          <circle cx="18" cy="14" r="2" fill="white" />
        </svg>
      ),
      color: "from-red-500 to-red-600",
    },
    // Content Creation Tools
    {
      name: "Adobe Premiere",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <rect width="24" height="24" rx="4" fill="#9999FF" />
          <path
            fill="white"
            d="M7 6h3.5c2.5 0 4.5 2 4.5 4.5S12.5 15 10.5 15H9v3H7V6zm2 2v5h1.5c1.4 0 2.5-1.1 2.5-2.5S11.9 8 10.5 8H9z"
          />
          <path fill="white" d="M16 12h2v6h-2z" />
          <circle cx="17" cy="9" r="1" fill="white" />
        </svg>
      ),
      color: "from-purple-600 to-pink-600",
    },
    {
      name: "Photoshop",
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8">
          <rect width="24" height="24" rx="4" fill="#31A8FF" />
          <path
            fill="white"
            d="M7 6h3.5c2.5 0 4.5 2 4.5 4.5S12.5 15 10.5 15H9v3H7V6zm2 2v5h1.5c1.4 0 2.5-1.1 2.5-2.5S11.9 8 10.5 8H9z"
          />
          <path fill="white" d="M16 10.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5H17v2.5h-1v-5z" />
        </svg>
      ),
      color: "from-blue-600 to-purple-600",
    },
  ]

  const experiences = [
    {
      period: "08/2023 - Present",
      role: "Software Quality Assurance Engineer",
      company: "Zest Learning Pvt. Ltd.",
      location: "Mumbai, Maharashtra",
      description:
        "Leading quality assurance initiatives for educational technology products, focusing on comprehensive testing strategies and team collaboration.",
      achievements: [
        "Drove end-to-end quality for 6+ critical modules across two major product lines, consistently delivering on-time, robust releases that set new benchmarks for reliability",
        "Engineered and executed comprehensive manual and automated test cycles using the latest tools (Selenium WebDriver, Postman, MySQL Workbench, Grafana), dramatically reducing defect density and boosting product stability",
        "Championed cross-functional collaboration, partnering closely with developers and designers to elevate user experience and proactively resolve issues, earning top recognition for ownership and leadership",
        "Mentored and guided team members, orchestrated seamless knowledge transfers, and introduced agile testing practices that accelerated resolution time and fostered a culture of excellence",
      ],
    },
  ]

  const interests = [
    {
      icon: Dumbbell,
      title: "Fitness Enthusiast",
      description:
        "Passionate about strength training and maintaining a healthy lifestyle. Fitness keeps me disciplined and focused in both personal and professional life.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: Camera,
      title: "Travel & Photography",
      description:
        "Love exploring new places and capturing moments. Always excited to discover new destinations and experiences through the lens.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: PenTool,
      title: "Content Creation",
      description:
        "Passionate about video editing, photo editing, and visual storytelling. I create engaging content that combines technical precision with creative flair.",
      color: "from-purple-500 to-indigo-500",
    },
  ]

  const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark" : ""}`}>
      {/* Custom Scroll Progress Indicator */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50">
        <div className="flex flex-col space-y-3">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              className="relative group cursor-pointer"
              onClick={() => {
                document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" })
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <div
                className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                  activeSection === section.id
                    ? "bg-blue-600 border-blue-600 scale-125 shadow-lg shadow-blue-600/50"
                    : "bg-transparent border-gray-400 dark:border-gray-600 hover:border-blue-600 hover:shadow-md hover:shadow-blue-600/30"
                }`}
              />
              <div className="absolute right-6 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-xl">
                  {section.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
        whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.4)" }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowUp size={20} className="group-hover:-translate-y-0.5 transition-transform duration-200" />
        <span className="text-sm font-medium">Scroll to Top</span>
      </motion.button>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center group cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <span className="font-bold text-xl text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                Saiyam Parmar
              </span>
            </motion.div>

            <div className="flex items-center space-x-8">
              <div className="hidden md:flex space-x-8">
                {sections.map((section) => (
                  <motion.a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`transition-all duration-300 font-medium px-3 py-2 rounded-lg relative overflow-hidden ${
                      activeSection === section.id
                        ? "text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-900/20"
                        : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {section.label}
                  </motion.a>
                ))}
              </div>

              <motion.button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
      >
        {/* Background QA Elements */}
        <div className="absolute inset-0 opacity-10 dark:opacity-5">
          <motion.div
            className="absolute top-20 left-10 text-6xl font-bold text-blue-600 transform rotate-12"
            whileHover={{ scale: 1.2, rotate: 15, color: "#3B82F6" }}
          >
            QA
          </motion.div>
          <motion.div
            className="absolute top-40 right-20 text-4xl font-bold text-purple-600 transform -rotate-12"
            whileHover={{ scale: 1.2, rotate: -15, color: "#9333EA" }}
          >
            TEST
          </motion.div>
          <motion.div
            className="absolute bottom-40 left-20 text-5xl font-bold text-green-600 transform rotate-45"
            whileHover={{ scale: 1.3, rotate: 50, color: "#059669" }}
          >
            ✓
          </motion.div>
          <motion.div
            className="absolute bottom-20 right-40 text-4xl font-bold text-orange-600 transform -rotate-45"
            whileHover={{ scale: 1.2, rotate: -50, color: "#EA580C" }}
          >
            BUG
          </motion.div>
          <motion.div
            className="absolute top-60 left-1/4 text-3xl font-bold text-red-600 transform rotate-12"
            whileHover={{ scale: 1.2, rotate: 15, color: "#DC2626" }}
          >
            DEBUG
          </motion.div>
          <motion.div
            className="absolute bottom-60 right-1/4 text-3xl font-bold text-cyan-600 transform -rotate-12"
            whileHover={{ scale: 1.2, rotate: -15, color: "#0891B2" }}
          >
            AUTO
          </motion.div>
          <motion.div
            className="absolute top-32 right-1/3 text-3xl font-bold text-indigo-600 transform rotate-45"
            whileHover={{ scale: 1.2, rotate: 50, color: "#4F46E5" }}
          >
            SELENIUM
          </motion.div>
          <motion.div
            className="absolute bottom-32 left-1/3 text-3xl font-bold text-emerald-600 transform -rotate-45"
            whileHover={{ scale: 1.2, rotate: -50, color: "#059669" }}
          >
            PLAYWRIGHT
          </motion.div>
        </div>

        {/* Animated Background Blobs */}
        <motion.div style={{ y: y1 }} className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-400 to-orange-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-500"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              {/* Simple Greeting */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-2xl text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 cursor-default">
                  Hey, there 👋
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-2 cursor-default"
              >
                I'm{" "}
                <motion.span
                  className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                  whileHover={{
                    backgroundImage: "linear-gradient(45deg, #3B82F6, #9333EA, #EC4899)",
                    scale: 1.05,
                  }}
                >
                  Saiyam Parmar
                </motion.span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6 cursor-default"
              >
                a Software Quality Assurance Engineer
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg leading-relaxed cursor-default"
              >
                currently focused on ensuring software quality through comprehensive testing strategies, automating test
                workflows, and delivering robust EdTech solutions efficiently.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 mb-8"
              >
                <motion.a
                  href="#about"
                  className="inline-flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.4)",
                    y: -2,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  About Me
                </motion.a>
                <motion.a
                  href="#contact"
                  className="inline-flex items-center px-8 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.4)",
                    y: -2,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Let's Connect
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex items-center gap-6 text-gray-700 dark:text-gray-300 text-base"
              >
                <motion.div className="flex items-center gap-2 cursor-default">
                  <MapPin size={18} className="text-blue-600" />
                  <span className="font-semibold">Mumbai, India</span>
                </motion.div>
                <motion.div className="flex items-center gap-2 cursor-default">
                  <Phone size={18} className="text-blue-600" />
                  <span className="font-semibold">9967245250</span>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Side - Photo with Floating Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative flex justify-center"
              ref={imageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Main Photo - Mouse Tracking */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="relative z-10 cursor-pointer"
                style={{ x: imageX, y: imageY }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-80 h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-700 hover:shadow-3xl hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300">
                  <img src="/images/saiyam-photo.png" alt="Saiyam Parmar" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Enhanced Floating Skill Icons */}
              {/* Selenium - Top Right */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute top-8 right-8 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-200 cursor-pointer group"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: "0 20px 25px -5px rgba(67, 176, 42, 0.4)",
                  borderColor: "#43B02A",
                }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 group-hover:scale-110 transition-transform duration-300">
                  <path
                    fill="#43B02A"
                    d="M19.319 8.336c-1.904 0-3.448 1.544-3.448 3.448s1.544 3.448 3.448 3.448 3.448-1.544 3.448-3.448-1.544-3.448-3.448-3.448zm-7.138 0c-1.904 0-3.448 1.544-3.448 3.448s1.544 3.448 3.448 3.448 3.448-1.544 3.448-3.448-1.544-3.448-3.448-3.448zm-7.138 0c-1.904 0-3.448 1.544-3.448 3.448s1.544 3.448 3.448 3.448 3.448-1.544 3.448-3.448-1.544-3.448-3.448-3.448z"
                  />
                </svg>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">Selenium</div>
                </div>
              </motion.div>

              {/* Postman - Top Left */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute top-16 left-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-200 cursor-pointer group"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: "0 20px 25px -5px rgba(255, 108, 55, 0.4)",
                  borderColor: "#FF6C37",
                }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 group-hover:scale-110 transition-transform duration-300">
                  <path
                    fill="#FF6C37"
                    d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-5.534 5.534l-.307.307-1.643-1.643.307-.307 1.643 1.643zm-2.471 2.471a.855.855 0 0 0 .593-.25l4.453-4.453.307.307.643.643c-4.389 4.376-5.18 4.418-5.996 3.753z"
                  />
                </svg>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">Postman</div>
                </div>
              </motion.div>

              {/* Playwright - Right Middle */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-200 cursor-pointer group"
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: "0 20px 25px -5px rgba(46, 173, 51, 0.4)",
                  borderColor: "#2EAD33",
                }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 group-hover:scale-110 transition-transform duration-300">
                  <rect width="24" height="24" rx="4" fill="#2EAD33" />
                  <path fill="white" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  <circle cx="12" cy="12" r="3" fill="white" />
                </svg>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">Playwright</div>
                </div>
              </motion.div>

              {/* JIRA - Bottom Right */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                className="absolute bottom-8 right-12 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-200 cursor-pointer group"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: "0 20px 25px -5px rgba(0, 82, 204, 0.4)",
                  borderColor: "#0052CC",
                }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 group-hover:scale-110 transition-transform duration-300">
                  <path
                    fill="#0052CC"
                    d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129V8.915A5.214 5.214 0 0 0 18.294 3.7V5.757a1.005 1.005 0 0 0-1.005 1.005zm5.723-5.756H11.459a5.215 5.215 0 0 0 5.215 5.214h2.129V3.158A5.214 5.214 0 0 0 24.017 0V1.005a1.005 1.005 0 0 0-1.005 1.005z"
                  />
                </svg>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">JIRA</div>
                </div>
              </motion.div>

              {/* Git - Bottom Left */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.6 }}
                className="absolute bottom-16 left-8 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-200 cursor-pointer group"
                animate={{ x: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1.5 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: "0 20px 25px -5px rgba(240, 80, 50, 0.4)",
                  borderColor: "#F05032",
                }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 group-hover:scale-110 transition-transform duration-300">
                  <path
                    fill="#F05032"
                    d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.6-.719.721-1.881.721-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"
                  />
                </svg>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">Git</div>
                </div>
              </motion.div>

              {/* TestNG - Left Middle */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.8 }}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-200 cursor-pointer group"
                animate={{ x: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 2.5 }}
                whileHover={{
                  scale: 1.2,
                  boxShadow: "0 20px 25px -5px rgba(37, 161, 98, 0.4)",
                  borderColor: "#25A162",
                }}
              >
                <svg viewBox="0 0 24 24" className="w-8 h-8 group-hover:scale-110 transition-transform duration-300">
                  <circle cx="12" cy="12" r="10" fill="#25A162" />
                  <path fill="white" d="M9 7l6 5-6 5V7z" />
                </svg>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">TestNG</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          whileHover={{ scale: 1.2, color: "#3B82F6" }}
        >
          <ChevronDown
            className="text-gray-400 dark:text-gray-500 hover:text-blue-600 transition-colors duration-300"
            size={32}
          />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
            <motion.div
              className="w-24 h-1 bg-blue-600 mx-auto"
              whileHover={{ width: "6rem", backgroundColor: "#9333EA" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 cursor-default">
              I'm a passionate Quality Assurance Engineer with{" "}
              <strong className="hover:text-blue-600 transition-colors duration-300">
                2 years of hands-on experience
              </strong>{" "}
              in delivering robust, user-focused digital products. I specialize in both manual and automated testing,
              working with cutting-edge tools like Selenium, Playwright, Postman, and MySQL.
            </motion.p>

            <motion.p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 cursor-default">
              My expertise spans{" "}
              <strong className="hover:text-blue-600 transition-colors duration-300">EdTech products</strong>, where
              I've successfully led end-to-end quality assurance for multiple critical modules. I thrive on
              cross-functional collaboration, mentoring team members, and implementing agile testing practices that
              accelerate delivery while maintaining excellence.
            </motion.p>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <motion.div className="text-center cursor-default">
                <motion.div
                  className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2"
                  whileHover={{ scale: 1.2, color: "#9333EA" }}
                >
                  2+
                </motion.div>
                <div className="text-gray-600 dark:text-gray-300">Years Experience</div>
              </motion.div>
              <motion.div className="text-center cursor-default">
                <motion.div
                  className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2"
                  whileHover={{ scale: 1.2, color: "#9333EA" }}
                >
                  6+
                </motion.div>
                <div className="text-gray-600 dark:text-gray-300">Critical Modules Tested</div>
              </motion.div>
              <motion.div className="text-center cursor-default">
                <motion.div
                  className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2"
                  whileHover={{ scale: 1.2, color: "#9333EA" }}
                >
                  100%
                </motion.div>
                <div className="text-gray-600 dark:text-gray-300">On-time Delivery</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills & Tools Section */}
      <section id="skills" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Skills & Tools</h2>
            <motion.div
              className="w-24 h-1 bg-blue-600 mx-auto mb-6"
              whileHover={{ width: "6rem", backgroundColor: "#9333EA" }}
            />
          </motion.div>

          <div className="grid lg:grid-cols-1 gap-16 items-start">
            {/* Skills Grid - Full Width */}
            <div>
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                {skillsWithIcons.slice(0, 9).map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center group cursor-pointer"
                    whileHover={{ scale: 1.1, y: -10 }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-3 transition-all duration-300 border border-gray-200"
                      whileHover={{
                        boxShadow: "0 10px 20px -5px rgba(59, 130, 246, 0.3)",
                        scale: 1.05,
                      }}
                    >
                      <motion.div whileHover={{ scale: 1.2, rotate: 5 }}>{skill.icon}</motion.div>
                    </motion.div>
                    <motion.span
                      className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300"
                      whileHover={{ fontWeight: "bold", scale: 1.1 }}
                    >
                      {skill.name}
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Professional Experience</h2>
            <motion.div
              className="w-24 h-1 bg-blue-600 mx-auto"
              whileHover={{ width: "6rem", backgroundColor: "#9333EA" }}
            />
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <motion.div
                  className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 cursor-default"
                  whileHover={{
                    boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)",
                    borderColor: "#3B82F6",
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <motion.h3
                        className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
                        whileHover={{ color: "#3B82F6", scale: 1.02 }}
                      >
                        {exp.role}
                      </motion.h3>
                      <motion.p
                        className="text-lg text-blue-600 dark:text-blue-400 font-medium"
                        whileHover={{ scale: 1.05, fontWeight: "bold" }}
                      >
                        {exp.company}
                      </motion.p>
                    </div>
                    <div className="text-right mt-2 md:mt-0">
                      <motion.div
                        className="flex items-center text-gray-500 dark:text-gray-400 mb-1"
                        whileHover={{ color: "#3B82F6", scale: 1.05 }}
                      >
                        <Calendar className="mr-2" size={16} />
                        <span className="text-sm font-medium">{exp.period}</span>
                      </motion.div>
                      <motion.div
                        className="flex items-center text-gray-500 dark:text-gray-400"
                        whileHover={{ color: "#3B82F6", scale: 1.05 }}
                      >
                        <MapPin className="mr-2" size={16} />
                        <span className="text-sm">{exp.location}</span>
                      </motion.div>
                    </div>
                  </div>

                  <motion.p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed cursor-default">
                    {exp.description}
                  </motion.p>

                  <div className="space-y-3">
                    <motion.h4
                      className="text-lg font-semibold text-gray-900 dark:text-white"
                      whileHover={{ color: "#3B82F6", scale: 1.02 }}
                    >
                      Key Achievements:
                    </motion.h4>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start cursor-default"
                          whileHover={{ scale: 1.01, x: 5 }}
                        >
                          <CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={18} />
                          <motion.span
                            className="text-gray-600 dark:text-gray-300 leading-relaxed"
                            whileHover={{ color: "#374151" }}
                          >
                            {achievement}
                          </motion.span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Interests Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Beyond Work</h2>
            <motion.div
              className="w-24 h-1 bg-blue-600 mx-auto"
              whileHover={{ width: "6rem", backgroundColor: "#9333EA" }}
            />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {interests.map((interest, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 group cursor-pointer"
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)",
                  borderColor: "#3B82F6",
                }}
              >
                <motion.div
                  className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${interest.color} rounded-full mb-4 transition-transform duration-300`}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  <interest.icon className="text-white" size={32} />
                </motion.div>

                <motion.h3
                  className="text-xl font-bold text-gray-900 dark:text-white mb-3"
                  whileHover={{ color: "#3B82F6", scale: 1.05 }}
                >
                  {interest.title}
                </motion.h3>

                <motion.p className="text-gray-600 dark:text-gray-300" whileHover={{ scale: 1.02 }}>
                  {interest.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Get In Touch</h2>
            <motion.div
              className="w-24 h-1 bg-blue-600 mx-auto mb-8"
              whileHover={{ width: "6rem", backgroundColor: "#9333EA" }}
            />
            <motion.p className="text-lg text-gray-600 dark:text-gray-300 cursor-default" whileHover={{ scale: 1.02 }}>
              I'm always open to discussing new opportunities and interesting projects in quality assurance.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.form
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <motion.label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  whileHover={{ color: "#3B82F6", fontWeight: "bold" }}
                >
                  Name
                </motion.label>
                <motion.input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300"
                  placeholder="Your Name"
                  whileFocus={{
                    scale: 1.02,
                    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                  }}
                />
              </div>

              <div>
                <motion.label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  whileHover={{ color: "#3B82F6", fontWeight: "bold" }}
                >
                  Email
                </motion.label>
                <motion.input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300"
                  placeholder="your.email@example.com"
                  whileFocus={{
                    scale: 1.02,
                    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                  }}
                />
              </div>

              <div>
                <motion.label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  whileHover={{ color: "#3B82F6", fontWeight: "bold" }}
                >
                  Message
                </motion.label>
                <motion.textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300"
                  placeholder="Your message..."
                  whileFocus={{
                    scale: 1.02,
                    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                  }}
                />
              </div>

              <motion.button
                type="submit"
                className="w-full px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-300 transform shadow-lg hover:shadow-xl"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.4)",
                  y: -2,
                }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Let's Connect</h3>
                <motion.p className="text-gray-600 dark:text-gray-300 mb-6 cursor-default" whileHover={{ scale: 1.01 }}>
                  Feel free to reach out through any of these channels. I typically respond within 24 hours.
                </motion.p>
              </div>

              <div className="space-y-4">
                <motion.a
                  href="mailto:saiyam14032002@gmail.com"
                  className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.25)",
                    borderColor: "#3B82F6",
                    y: -2,
                  }}
                >
                  <Mail className="text-blue-600 mr-4" size={24} />
                  <div>
                    <motion.div className="font-medium text-gray-900 dark:text-white" whileHover={{ color: "#3B82F6" }}>
                      Email
                    </motion.div>
                    <div className="text-gray-600 dark:text-gray-300">saiyam14032002@gmail.com</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/saiyam-parmar-74a197212/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.25)",
                    borderColor: "#3B82F6",
                    y: -2,
                  }}
                >
                  <Linkedin className="text-blue-600 mr-4" size={24} />
                  <div>
                    <motion.div className="font-medium text-gray-900 dark:text-white" whileHover={{ color: "#3B82F6" }}>
                      LinkedIn
                    </motion.div>
                    <div className="text-gray-600 dark:text-gray-300">Connect with me</div>
                  </div>
                </motion.a>

                <motion.div
                  className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 cursor-default"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.25)",
                    borderColor: "#3B82F6",
                    y: -2,
                  }}
                >
                  <Phone className="text-blue-600 mr-4" size={24} />
                  <div>
                    <motion.div className="font-medium text-gray-900 dark:text-white" whileHover={{ color: "#3B82F6" }}>
                      Phone
                    </motion.div>
                    <div className="text-gray-600 dark:text-gray-300">9967245250</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center text-gray-600 dark:text-gray-300 cursor-default"
            whileHover={{ scale: 1.02, color: "#3B82F6" }}
          >
            <p>&copy; 2025 Saiyam Parmar. All rights reserved.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
