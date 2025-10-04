import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: "50+", label: "Projects Delivered", icon: "🚀" },
    { number: "3+", label: "Years Experience", icon: "⭐" },
    { number: "100%", label: "Client Satisfaction", icon: "💯" },
    { number: "24/7", label: "Support Available", icon: "🛠️" },
  ];

  const team = [
    {
      name: "Alex Johnson",
      role: "Lead Developer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      description:
        "Full-stack developer with 8+ years of experience in modern web technologies.",
    },
    {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      description:
        "Creative designer passionate about creating intuitive and beautiful user experiences.",
    },
    {
      name: "Mike Rodriguez",
      role: "DevOps Engineer",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      description:
        "Infrastructure specialist focused on scalable and secure deployment solutions.",
    },
  ];

  const values = [
    {
      icon: "🎯",
      title: "Quality First",
      description:
        "We never compromise on quality. Every line of code, every design element is crafted with precision and care.",
    },
    {
      icon: "⚡",
      title: "Performance",
      description:
        "Speed and efficiency are at the core of everything we build. We optimize for the best user experience.",
    },
    {
      icon: "🔒",
      title: "Security",
      description:
        "Security is paramount. We implement best practices and stay updated with the latest security standards.",
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description:
        "We work closely with our clients, maintaining transparent communication throughout the development process.",
    },
  ];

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

  return (
    <section id="about" className="section-padding bg-dark-primary">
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
            <span className="inline-block px-4 py-2 bg-accent-purple/10 text-accent-purple rounded-full text-sm font-semibold">
              About OBSoft
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Crafting Digital
            <span className="block gradient-text">Excellence</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-light max-w-3xl mx-auto leading-relaxed"
          >
            We are a passionate team of developers, designers, and innovators
            dedicated to creating exceptional digital experiences that drive
            business growth.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
            <div className="space-y-4 text-gray-light leading-relaxed">
              <p>
                Founded in 2021, OBSoft emerged from a simple vision: to bridge
                the gap between innovative ideas and exceptional digital
                solutions. What started as a small team of passionate developers
                has grown into a full-service development agency.
              </p>
              <p>
                We believe that technology should serve people, not the other
                way around. Every project we undertake is approached with this
                philosophy in mind, ensuring that our solutions are not just
                technically sound, but also user-friendly and business-focused.
              </p>
              <p>
                Our commitment to continuous learning and adaptation keeps us at
                the forefront of technological innovation, enabling us to
                deliver cutting-edge solutions that meet the evolving needs of
                our clients.
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="glass-effect rounded-xl p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
                }
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-light text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mb-20"
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Our Values</h3>
            <p className="text-gray-light max-w-2xl mx-auto">
              These core principles guide everything we do and shape how we work
              with our clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="glass-effect rounded-xl p-6 text-center group hover:bg-white/10 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                  {value.title}
                </h4>
                <p className="text-gray-light text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Meet Our Team
            </h3>
            <p className="text-gray-light max-w-2xl mx-auto">
              The talented individuals behind OBSoft's success, each bringing
              unique expertise and passion to every project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="glass-effect rounded-xl p-6 text-center group hover:bg-white/10 transition-all duration-300"
                whileHover={{ y: -10 }}
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-accent-blue/20 group-hover:border-accent-blue/50 transition-all duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                  {member.name}
                </h4>
                <p className="text-accent-blue font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-light text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-effect rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Work With Us?
            </h3>
            <p className="text-gray-light mb-6">
              Let's discuss your project and see how our team can help you
              achieve your goals.
            </p>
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
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
