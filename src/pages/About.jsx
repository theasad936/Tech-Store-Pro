import { motion } from "framer-motion";
import { FaUsers, FaAward, FaGlobeAmericas, FaHeart } from "react-icons/fa";
import "../styles/About.css";

function About() {
  const values = [
    {
      icon: <FaAward />,
      title: "Quality Products",
      description: "We curate only the best tech products for our customers",
    },
    {
      icon: <FaHeart />,
      title: "Customer Care",
      description: "Your satisfaction is our top priority",
    },
    {
      icon: <FaGlobeAmericas />,
      title: "Global Reach",
      description: "We deliver to customers worldwide",
    },
    {
      icon: <FaUsers />,
      title: "Expert Team",
      description: "Our team is passionate about technology",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <motion.section
        className="about-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-hero-content">
          <h1>About TechStore Pro</h1>
          <p>Bringing Innovation to Your Doorstep Since 2020</p>
        </div>
      </motion.section>

      {/* Story Section */}
      <motion.section
        className="story-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="story-container">
          <div className="story-text">
            <h2>Our Story</h2>
            <p>
              Founded in 2020, TechStore Pro was born from a passion for technology and a desire to make premium tech products accessible to everyone. We started with a small team and a big vision.
            </p>
            <p>
              Today, we've grown into a trusted destination for tech enthusiasts, professionals, and everyday users looking for quality gadgets and exceptional customer service.
            </p>
            <p>
              Our commitment to excellence has made us one of the fastest-growing online tech retailers in the industry.
            </p>
          </div>
          <motion.div
            className="story-image"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src="/Dummy.jpg"
              alt="TechStore Pro Store"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="stats-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="stats-container">
          <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
            <h3>50K+</h3>
            <p>Happy Customers</p>
          </motion.div>
          <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
            <h3>10K+</h3>
            <p>Products</p>
          </motion.div>
          <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
            <h3>150+</h3>
            <p>Countries</p>
          </motion.div>
          <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
            <h3>4.9/5</h3>
            <p>Average Rating</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section
        className="values-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2>Our Values</h2>
        <div className="values-grid">
          {values.map((value, idx) => (
            <motion.div key={idx} className="value-card" variants={itemVariants}>
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section
        className="team-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {[1, 2, 3, 4].map((member) => (
            <motion.div
              key={member}
              className="team-member"
              whileHover={{ y: -10 }}
            >
              <img
                src="/Dummy.jpg"
                alt={`Team Member ${member}`}
              />
              <h3>Team Member {member}</h3>
              <p>Position Title</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}

export default About;
