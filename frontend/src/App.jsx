import { useState } from "react";
import {
    Mail,
    MapPin,
    Code2,
    ArrowUpRight,
    Send,
    GraduationCap,
    Globe
} from "lucide-react";
import { submitContact } from "./services/api";
import "./App.css";

function App() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const skills = [
        "HTML", "CSS", "JavaScript", "React",
        "Java", "Node.js", "Express.js",
        "MySQL", "Git", "GitHub"
    ];

    const projects = [
        {
            title: "Project One",
            description: "Add your first real project description here.",
            tech: "React • Node.js • MySQL",
            github: "",
            demo: ""
        },
        {
            title: "Project Two",
            description: "Add your second real project description here.",
            tech: "JavaScript • HTML • CSS",
            github: "",
            demo: ""
        }
    ];

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus("");

        try {
            const result = await submitContact(form);

            setStatus(result.message);

            setForm({
                name: "",
                email: "",
                message: ""
            });

        } catch (error) {
            setStatus(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="portfolio">

            {/* NAVBAR */}

            <nav className="navbar">
                <a href="#home" className="logo">
                    Asfan<span>.</span>
                </a>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>

            {/* HERO */}

            <section id="home" className="hero">
                <div className="hero-content">
                    <p className="welcome">
                        HELLO, WELCOME TO MY PORTFOLIO
                    </p>

                    <h1>
                        Hi, I'm <span>Asfan Ali Khan</span>
                    </h1>

                    <h2>Full Stack Developer</h2>

                    <p className="hero-description">
                        I build responsive and user-friendly
                        web applications using modern web
                        technologies. I enjoy learning,
                        developing and solving problems
                        through programming.
                    </p>

                    <div className="hero-buttons">
                        <a href="#projects" className="primary-btn">
                            View My Work <ArrowUpRight size={18}/>
                        </a>

                        <a href="#contact" className="secondary-btn">
                            Contact Me
                        </a>
                    </div>

                    <div className="social-links">

    <a
        href="https://github.com/YOUR_USERNAME"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
    >
        <Code2 />
    </a>

    <a
        href="https://linkedin.com/in/YOUR_USERNAME"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
    >
        <Globe />
    </a>

    <a
        href="mailto:YOUR_EMAIL@example.com"
        aria-label="Email"
    >
        <Mail />
    </a>

</div>
                </div>

                <div className="hero-card">
                    <div className="profile-circle">
                        <Code2 size={75}/>
                    </div>
                    <h3>Full Stack Developer</h3>
                    <p>Learning • Building • Growing</p>
                </div>
            </section>

            {/* ABOUT */}

            <section id="about" className="section">
                <p className="section-label">GET TO KNOW ME</p>
                <h2 className="section-title">About Me</h2>

                <div className="about-content">
                    <div>
                        <h3>I'm Asfan Ali Khan</h3>

                        <p>
                            I have completed my Bachelor's degree
                            from Centurion University of Technology
                            and Management.
                        </p>

                        <p>
                            I have knowledge of HTML, CSS,
                            JavaScript, Java, Node.js, MySQL,
                            Git and GitHub. I am continuously
                            improving my development skills
                            through practical projects and
                            hands-on learning.
                        </p>

                        <p>
                            My goal is to become a skilled
                            Full Stack Developer and build
                            useful real-world applications.
                        </p>
                    </div>

                    <div className="education-card">
                        <GraduationCap size={35}/>

                        <h3>Bachelor's Degree</h3>

                        <p>
                            Centurion University of Technology
                            and Management
                        </p>
                    </div>
                </div>
            </section>

            {/* SKILLS */}

            <section id="skills" className="section">
                <p className="section-label">WHAT I KNOW</p>
                <h2 className="section-title">My Skills</h2>

                <div className="skills-grid">
                    {skills.map((skill) => (
                        <div className="skill-card" key={skill}>
                            <Code2 size={20}/>
                            <span>{skill}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* PROJECTS */}

            <section id="projects" className="section">
                <p className="section-label">MY WORK</p>
                <h2 className="section-title">Projects</h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div className="project-card" key={index}>
                            <div className="project-icon">
                                <Code2 size={35}/>
                            </div>

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                            <small>{project.tech}</small>

                            <div className="project-links">
                                {project.github && (
                                    <a href={project.github}
                                       target="_blank"
                                       rel="noreferrer">
                                        GitHub <ArrowUpRight size={15}/>
                                    </a>
                                )}

                                {project.demo && (
                                    <a href={project.demo}
                                       target="_blank"
                                       rel="noreferrer">
                                        Live Demo <ArrowUpRight size={15}/>
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CONTACT */}

            <section id="contact" className="section">
                <p className="section-label">LET'S CONNECT</p>
                <h2 className="section-title">Contact Me</h2>

                <div className="contact-content">

                    <div className="contact-info">
                        <h3>Let's work together!</h3>

                        <p>
                            Have a question, opportunity or project
                            in mind? Send me a message.
                        </p>

                        <div className="contact-detail">
                            <Mail/>
                            <a href="mailto:YOUR_EMAIL@example.com">
                                YOUR_EMAIL@example.com
                            </a>
                        </div>

                        <div className="contact-detail">
                            <MapPin/>
                            <span>Jharkhand, India</span>
                        </div>
                    </div>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                            minLength="2"
                            maxLength="100"
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={handleChange}
                            maxLength="150"
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Your Message"
                            value={form.message}
                            onChange={handleChange}
                            minLength="10"
                            maxLength="3000"
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Sending..." : "Send Message"}
                            <Send size={17}/>
                        </button>

                        {status && (
                            <p className="form-status" role="status">
                                {status}
                            </p>
                        )}
                    </form>
                </div>
            </section>

            {/* FOOTER */}

            <footer>
                <p>
                    © {new Date().getFullYear()} Asfan Ali Khan.
                    All Rights Reserved.
                </p>
                <a href="#home">Back to Top ↑</a>
            </footer>

        </div>
    );
}

export default App;