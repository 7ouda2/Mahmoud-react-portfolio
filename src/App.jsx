import { useEffect, useState } from "react";
import profile from "./assets/profile.png";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import bankImg from "../bank.webp";
import llImg from "../ll.jpg";
import llv2Img from "../llv2.png";
import llv3Img from "../llv3.png";
import "./App.css";
function App() {
  const [showHeader, setShowHeader] = useState(true);

  const [messageSent, setMessageSent] = useState(false);

const [formData, setFormData] = useState({
  name: "",
  email: "",
  enquiry: "Freelance Project",
  message: "",
});

const [errors, setErrors] = useState({});
const [loading, setLoading] = useState(false);

const validateForm = () => {
  const newErrors = {};

  if (!formData.name) {
    newErrors.name = "Required";
  }

  if (!formData.email) {
    newErrors.email = "Required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Invalid email address";
  }

  if (!formData.message) {
    newErrors.message = "Required";
  } else if (formData.message.length < 25) {
    newErrors.message = "Must be at least 25 characters";
  }

  return newErrors;
};
  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value,
  });
};
const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validateForm();

  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    return;
  }

  setLoading(true);

  setTimeout(() => {
    setLoading(false);

    setMessageSent(true);
  }, 1500);
};

useEffect(() => {
  let lastScroll = window.scrollY;

  const handleScroll = () => {
    if (window.scrollY > lastScroll) {
      setShowHeader(false);
    } else {
      setShowHeader(true);
    }

    lastScroll = window.scrollY;
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  return (
    <>
      <header className={showHeader ? "header" : "header hidden"}>
        <div className="social-icons">

  <a
    href="https://github.com/7ouda2"
    target="_blank"
  >
    <FaGithub />
  </a>

  <a
    href="https://linkedin.com/in/mahmoud-ibrahim-585922383"
    target="_blank"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://www.facebook.com/mahmoud.ibrahim.52928"
    target="_blank"
  >
    <FaFacebook />
  </a>

  <a
    href="https://www.instagram.com/7ouda180?igsh=NWZ5OWxpczFhN2J0&utm_source=qr"
    target="_blank"
  >
    <FaInstagram />
  </a>

  <a
    href="https://x.com/mahmoud1224126?s=21"
    target="_blank"
  >
    <FaTwitter />
  </a>

</div>
        <div className="logo"> 

        </div>

        <nav>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

   <section className="hero">
  <img src={profile} alt="Headshot of Mahmoud smiling, wearing casual shirt against a neutral background, conveys friendly and professional tone" className="profile-img" />
  <h1>hello, I am Mahmoud !</h1>
  <p> A frontend developer <br />
  specialised in React</p>
</section>
      <section id="projects" className="projects">

  <h2>Featured Projects</h2>

  <div className="projects-grid">

  <div className="card">
    <a
  href="https://github.com/7ouda2/Java-Project-Banking-System"
  target="_blank"
>
  <img src={bankImg} alt="Screenshot of Java banking system user interface showing account list and transaction options, clean data table layout, functional professional design" />
</a>
    <h3>Java Banking System</h3>
    <p>A Java project for managing bank accounts, deposits, withdrawals, and customer data.</p>
  </div>

  <div className="card">
    <a
  href="https://github.com/7ouda2/Little-Lemon-web-page-project"
  target="_blank"
>
  <img src={llImg} alt="Landing page for Little Lemon restaurant showing logo and hero section with menu highlights and call to action, bright welcoming color scheme" />
</a>
    <h3>Little Lemon Web Page</h3>
    <p>A restaurant landing page project using HTML and CSS with clean layout and styling.</p>
  </div>

  <div className="card">
    <a
  href="https://github.com/7ouda2/Little-Lemon-web-page-project-v2"
  target="_blank"
>
  <img src={llv2Img} alt="Updated Little Lemon website layout with improved navigation and featured dishes section, modern clean design and warm tones" />
</a>
    <h3>Little Lemon Web Page V2</h3>
    <p>An improved version of the Little Lemon website with better structure and design.</p>
  </div>

  <div className="card">
   <a
  href="https://github.com/7ouda2/little-lemon-js-project"
  target="_blank"
>
  <img src={llv3Img} alt="Interactive Little Lemon JavaScript demo showing dynamic menu filtering and user interactions, playful and engaging tone" />
</a>
    <h3>Little Lemon JS Project</h3>
    <p>A JavaScript project that adds interactivity and logic to the Little Lemon application.</p>
  </div>
  </div>
</section>

<section id="contact" className="contact">

  <h2>Contact Me</h2>

<form className="contact-form" onSubmit={handleSubmit}>

    <input
  type="text"
  name="name"
  placeholder="Your Name"
  value={formData.name}
  onChange={handleChange}
/>

{errors.name && <p className="error">{errors.name}</p>}

<input
  type="email"
  name="email"
  placeholder="Your Email"
  value={formData.email}
  onChange={handleChange}
/>

{errors.email && <p className="error">{errors.email}</p>}

<select
  name="enquiry"
  value={formData.enquiry}
  onChange={handleChange}
>
      <option>Freelance Project</option>
      <option>Job Opportunity</option>
      <option>Collaboration</option>
    </select>

  <textarea
  name="message"
  placeholder="Your Message"
  rows="6"
  value={formData.message}
  onChange={handleChange}
></textarea>

{errors.message && <p className="error">{errors.message}</p>}

    <button type="submit" disabled={loading}>
      {loading ? "Submitting..." : "Submit"}
    </button>
{messageSent && (
  <p className="success-message">Message sent successfully thank you we will get back to you soon</p>
)}
  </form>

</section>

    </>
  );
}

export default App;