import { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <motion.section
        className="contact-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Get In Touch</h1>
        <p>We'd love to hear from you. Send us a message!</p>
      </motion.section>

      <div className="contact-container">
        {/* Contact Info */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Contact Information</h2>

          <motion.div className="info-card" whileHover={{ x: 10 }}>
            <div className="info-icon">
              <FaMapMarkerAlt />
            </div>
            <div className="info-content">
              <h3>Address</h3>
              <p>Model Town, Multan 600001</p>
            </div>
          </motion.div>

          <motion.div className="info-card" whileHover={{ x: 10 }}>
            <div className="info-icon">
              <FaPhone />
            </div>
            <div className="info-content">
              <h3>Phone</h3>
              <p>+92-34123-45678</p>
            </div>
          </motion.div>

          <motion.div className="info-card" whileHover={{ x: 10 }}>
            <div className="info-icon">
              <FaEnvelope />
            </div>
            <div className="info-content">
              <h3>Email</h3>
              <p>support@techstorepro.com</p>
            </div>
          </motion.div>

          <motion.div className="info-card" whileHover={{ x: 10 }}>
            <div className="info-icon">
              <FaClock />
            </div>
            <div className="info-content">
              <h3>Business Hours</h3>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday - Sunday: 10:00 AM - 4:00 PM</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="contact-form-container"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Send us a Message</h2>
          {submitted && (
            <motion.div
              className="success-message"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              ✓ Thank you! We'll get back to you soon.
            </motion.div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+92-34 123-45678"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="How can we help?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Your message here..."
              />
            </div>

            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Map Section */}
      <motion.section
        className="map-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <iframe
          src="https://www.bing.com/images/search?view=detailV2&ccid=Rvdix%2fSX&id=873EA96C04EF2BB212D4D626EBA43E777A90E4D4&thid=OIP.Rvdix_SXXRk42PUzJ8_DggHaD8&mediaurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.46f762c7f4975d1938d8f53327cfc382%3frik%3d1OSQenc%252bpOsm1g%26riu%3dhttp%253a%252f%252fwww.pakpedia.pk%252ffiles%252fImage%252fjpg%252ffull%252f1a971816d20f41f66d2ff090f4ee3373.jpg%26ehk%3dLciZXulgc5j%252fqy7Rr2jTsopa1tUonMhOQ1XLJh4c1fo%253d%26risl%3d%26pid%3dImgRaw%26r%3d0&exph=330&expw=620&q=Multan+Map+in+Pakistan&FORM=IRPRST&ck=045B4FFB8BEAC4C8FF0CB1241705351A&selectedIndex=20&itb=0"
          width="100%"
          height="400"
          style={{ border: 0, borderRadius: "10px" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="TechStore Pro Location"
        />
      </motion.section>
    </div>
  );
}

export default Contact;
