import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Portfolio = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "web", name: "Web Development" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "design", name: "UI/UX Design" },
  ];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "web",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      description:
        "A modern e-commerce platform built with React and Node.js, featuring real-time inventory management and secure payment processing.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
      link: "#",
      features: [
        "Responsive Design",
        "Payment Integration",
        "Admin Dashboard",
        "Real-time Updates",
      ],
    },
    {
      id: 2,
      title: "Fitness Tracker App",
      category: "mobile",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      description:
        "Cross-platform mobile app for fitness tracking with social features and personalized workout recommendations.",
      technologies: ["React Native", "Firebase", "Redux", "Chart.js"],
      link: "#",
      features: [
        "Workout Tracking",
        "Social Features",
        "Progress Analytics",
        "Offline Mode",
      ],
    },
    {
      id: 3,
      title: "SaaS Dashboard",
      category: "design",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      description:
        "Comprehensive dashboard design for a SaaS platform with advanced analytics and user management capabilities.",
      technologies: ["Figma", "Adobe XD", "Sketch", "Principle"],
      link: "#",
      features: [
        "User Analytics",
        "Data Visualization",
        "Responsive Layout",
        "Dark Mode",
      ],
    },
    {
      id: 4,
      title: "Real Estate Portal",
      category: "web",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
      description:
        "Property listing platform with advanced search filters, virtual tours, and integrated CRM system.",
      technologies: ["Next.js", "PostgreSQL", "AWS", "Google Maps API"],
      link: "#",
      features: [
        "Property Search",
        "Virtual Tours",
        "CRM Integration",
        "Mobile Responsive",
      ],
    },
    {
      id: 5,
      title: "Food Delivery App",
      category: "mobile",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop",
      description:
        "Food delivery mobile app with real-time tracking, multiple payment options, and restaurant management system.",
      technologies: ["Flutter", "Firebase", "Google Maps", "Payment Gateway"],
      link: "#",
      features: [
        "Real-time Tracking",
        "Multiple Payments",
        "Restaurant Management",
        "Push Notifications",
      ],
    },
    {
      id: 6,
      title: "Healthcare Platform",
      category: "design",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop",
      description:
        "Healthcare management platform design with patient records, appointment scheduling, and telemedicine features.",
      technologies: ["Figma", "Adobe XD", "InVision", "Zeplin"],
      link: "#",
      features: [
        "Patient Records",
        "Appointment Booking",
        "Telemedicine",
        "HIPAA Compliant",
      ],
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <section id="portfolio" className="section-padding bg-dark-secondary/50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-accent-green/10 text-accent-green rounded-full text-sm font-semibold">
              Our Portfolio
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Featured
            <span className="block gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-light max-w-3xl mx-auto leading-relaxed"
          >
            Explore our portfolio of successful projects that showcase our
            expertise in creating innovative digital solutions across various
            industries.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              variants={itemVariants}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-accent-blue to-accent-purple text-white"
                  : "bg-gray-primary/30 text-gray-light hover:bg-gray-primary/50 hover:text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="group relative"
              >
                <div className="glass-effect rounded-xl overflow-hidden h-full card-hover">
                  {/* Project Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.a
                        href={project.link}
                        className="btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View Project
                      </motion.a>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-accent-blue font-medium uppercase tracking-wide">
                        {
                          categories.find((cat) => cat.id === project.category)
                            ?.name
                        }
                      </span>
                      <div className="flex space-x-1">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span
                            key={tech}
                            className="w-2 h-2 bg-accent-purple rounded-full"
                            style={{ opacity: 1 - index * 0.3 }}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                      {project.title}
                    </h3>

                    <p className="text-gray-light text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-primary/30 text-gray-light text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="space-y-1">
                      {project.features.slice(0, 3).map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center text-gray-light text-xs"
                        >
                          <svg
                            className="w-3 h-3 text-accent-green mr-2 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-effect rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Have a Project in Mind?
            </h3>
            <p className="text-gray-light mb-6">
              Let's work together to create something amazing. We'd love to hear
              about your project and discuss how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => {
                  const contactSection = document.querySelector("#contact");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
              </motion.button>
              <motion.button
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Projects
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
