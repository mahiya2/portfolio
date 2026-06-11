import profile from "./assets/Profile.jpeg";
import "./App.css";
import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiJavascript,
} from "react-icons/si";

function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Fazeela.dev</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home"
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #0F172A 0%, #0B1120 50%, #022C22 100%)",
          color: "#F8FAFC",

          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",

          padding: "100px 80px",
        }}
      >
        {/* Left Side */}
        <div style={{ maxWidth: "650px" }}>
          <p
            style={{
              color: "#14B8A6",
              letterSpacing: "3px",
              fontWeight: "bold",
              marginBottom: "15px",
            }}
          >
            HELLO, I'M
          </p>

         <h1
  style={{
    fontSize: "4.5rem",
    marginBottom: "10px",
    lineHeight: "1.1",
    whiteSpace: "nowrap",
  }}
>
  M. Fazeela Muskan
</h1>
          <h2
            style={{
              color: "#14B8A6",
              marginBottom: "25px",
              fontSize: "1.8rem",
            }}
          >
            Java Full Stack Developer
          </h2>

          <p
            style={{
              lineHeight: "1.8",
              color: "#CBD5E1",
              fontSize: "1.1rem",
            }}
          >
            Passionate Java Full Stack Developer skilled in React.js,
            Spring Boot, Java, MySQL and Data Structures & Algorithms.
            Focused on building scalable web applications and
            continuously improving problem-solving skills.
          </p>

         <div
  style={{
    marginTop: "35px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  }}
><a className="hero-btn"
  href="/resume.pdf"
  target="_blank"
  rel="noreferrer"
>
  <button
    style={{
      padding: "12px 25px",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
      backgroundColor: "#14B8A6",
      color: "white",
    }}
  >
    Resume
  </button>
</a>
            <a className="hero-btn"
              href="https://github.com/mahiya2"
              target="_blank"
              rel="noreferrer"
            >
              <button
                style={{
                  padding: "12px 25px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  backgroundColor: "#14B8A6",
                  color: "white",
                }}
              >
                GitHub
              </button>
            </a>

            <a className="hero-btn"
              href="https://www.linkedin.com/in/fazeela-muskan-a8146134b/"
              target="_blank"
              rel="noreferrer"
            >
              <button
                style={{
                  padding: "12px 25px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  backgroundColor: "#14B8A6",
                  color: "white",
                }}
              >
                LinkedIn
              </button>
            </a>
          </div>
        </div>

        {/* Right Side Image */}
        <div
          style={{
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            overflow: "hidden",
          }}
        >
          <img
            src={profile}
            alt="Fazeela Muskan"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "50%",
              display: "block",
            }}
          />
        </div>
      </section>
      {/* About Section */}
<section id="about"
  style={{
    background: "#0B1120",
    color: "#F8FAFC",
    padding: "100px 80px",
    textAlign: "center",
  }}
>
  <h2
    style={{
      fontSize: "3rem",
      color: "#14B8A6",
      marginBottom: "20px",
    }}
  >
    About Me
  </h2>

  <p
    style={{
      maxWidth: "800px",
      margin: "0 auto",
      color: "#CBD5E1",
      lineHeight: "1.8",
      fontSize: "1.1rem",
      marginBottom: "60px",
    }}
  >
    I am Fazeela Muskan, a B.Tech Computer Science (Data Science)
    student with a CGPA of 9.08. Passionate about Java Full Stack
    Development, I enjoy building scalable web applications using
    React.js, Spring Boot, and MySQL while continuously improving
    my problem-solving skills through Data Structures and Algorithms.
  </p>
<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
  }}
>
  <div
    style={{
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(20,184,166,0.2)",
      width: "220px",
      padding: "35px",
      borderRadius: "20px",
      textAlign: "center",
      transition: "all 0.3s ease",
cursor: "pointer",
    }}
  >
    <h1
      style={{
        fontSize: "3rem",
        color: "#14B8A6",
      }}
    >
      9.08
    </h1>

    <p
      style={{
        color: "#CBD5E1",
      }}
    >
      Current CGPA
    </p>
  </div>

  <div
    style={{
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(20,184,166,0.2)",
      width: "220px",
      padding: "35px",
      borderRadius: "20px",
      textAlign: "center",
      transition: "all 0.3s ease",
cursor: "pointer",
    }}
  >
    <h1
      style={{
        fontSize: "3rem",
        color: "#14B8A6",
      }}
    >
      3+
    </h1>

    <p
      style={{
        color: "#CBD5E1",
      }}
    >
      Projects Built
    </p>
  </div>

  <div
    style={{
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(20,184,166,0.2)",
      width: "220px",
      padding: "35px",
      borderRadius: "20px",
      textAlign: "center",
      transition: "all 0.3s ease",
cursor: "pointer",
    }}
  >
    <h1
      style={{
        fontSize: "3rem",
        color: "#14B8A6",
      }}
    >
      Java
    </h1>

    <p
      style={{
        color: "#CBD5E1",
      }}
    >
      Full Stack Focus
    </p>
  </div>

  <div
    style={{
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(20,184,166,0.2)",
      width: "220px",
      padding: "35px",
      borderRadius: "20px",
      textAlign: "center",
      transition: "all 0.3s ease",
cursor: "pointer",
    }}
  >
    <h1
      style={{
        fontSize: "3rem",
        color: "#14B8A6",
      }}
    >
      2027
    </h1>

    <p
      style={{
        color: "#CBD5E1",
      }}
    >
      Graduate
    </p>
  </div>
</div>
</section>
{/* Skills Section */}
<section id="skills"
  style={{
    background: "#0F172A",
    padding: "100px 80px",
    textAlign: "center",
    color: "white",
  }}
>
  <h2
    style={{
      color: "#14B8A6",
      fontSize: "3rem",
      marginBottom: "20px",
    }}
  >
    Tech Stack
  </h2>

  <p
    style={{
      color: "#CBD5E1",
      marginBottom: "50px",
      fontSize: "1.1rem",
    }}
  >
    Technologies and tools I use to build applications.
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "25px",
    }}
  >
    {[
      { icon: <FaJava />, name: "Java" },
      { icon: <FaReact />, name: "React.js" },
      { icon: <SiSpringboot />, name: "Spring Boot" },
      { icon: <SiMysql />, name: "MySQL" },
      { icon: <FaHtml5 />, name: "HTML" },
      { icon: <FaCss3Alt />, name: "CSS" },
      { icon: <SiJavascript />, name: "JavaScript" },
      { icon: <FaGithub />, name: "GitHub" },
    ].map((skill, index) => (
      <div
        key={index}
        style={{
          width: "180px",
          padding: "30px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(20,184,166,0.2)",
          textAlign: "center",
          transition: "all 0.3s ease",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            fontSize: "3rem",
            color: "#14B8A6",
            marginBottom: "15px",
          }}
        >
          {skill.icon}
        </div>

        <h3>{skill.name}</h3>
      </div>
    ))}
  </div>
</section>
{/* Projects Section */}
<section id="projects"
  style={{
    background: "#0B1120",
    padding: "100px 80px",
    color: "white",
    textAlign: "center",
  }}
>
  <h2
    style={{
      color: "#14B8A6",
      fontSize: "3rem",
      marginBottom: "20px",
    }}
  >
    Projects
  </h2>

  <p
    style={{
      color: "#CBD5E1",
      marginBottom: "60px",
    }}
  >
    A selection of projects showcasing my full stack development skills.
  </p>

  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "30px",
    }}
  >
    {/* Project 1 */}
    <div
      style={{
        width: "350px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
        textAlign: "left",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        Vehicle Booking Management System
      </h3>

      <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
        Built a full-stack vehicle reservation system with
        booking, cancellation and route management features.
      </p>

      <p style={{ marginTop: "15px" }}>
        React.js • Spring Boot • MySQL
      </p>
    </div>

    {/* Project 2 */}
    <div
      style={{
        width: "350px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
        textAlign: "left",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        AI Expense Tracker
      </h3>

      <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
        Developed an application to track and analyze
        daily expenses with an intuitive dashboard.
      </p>

      <p style={{ marginTop: "15px" }}>
        React.js • Node.js • Express.js • MongoDB
      </p>
    </div>

    {/* Project 3 */}
    <div
      style={{
        width: "350px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
        textAlign: "left",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        Portfolio Website
      </h3>

      <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
        Designed and developed a responsive portfolio
        website to showcase projects and technical skills.
      </p>

      <p style={{ marginTop: "15px" }}>
        React.js • HTML • CSS • JavaScript
      </p>
    </div>
  </div>
</section>
{/* Certifications Section */}
<section
  id="certifications"
  style={{
    background: "#0F172A",
    padding: "100px 80px",
    color: "white",
    textAlign: "center",
  }}
>
  <h2
    style={{
      color: "#14B8A6",
      fontSize: "3rem",
      marginBottom: "20px",
    }}
  >
    Certifications
  </h2>

  <p
    style={{
      color: "#CBD5E1",
      marginBottom: "50px",
    }}
  >
    Courses and certifications that strengthened my technical and professional skills.
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "25px",
      flexWrap: "wrap",
    }}
  >
    <div
      style={{
        width: "320px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        Java Programming
      </h3>

      <p style={{ marginTop: "10px", color: "#CBD5E1" }}>
        CodTech
      </p>

      <p style={{ marginTop: "15px" }}>
        Core Java, problem solving and practical implementation.
      </p>
    </div>

    <div
      style={{
        width: "320px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        Communication Skills
      </h3>

      <p style={{ marginTop: "10px", color: "#CBD5E1" }}>
        TCS iON
      </p>

      <p style={{ marginTop: "15px" }}>
        Verbal communication, public speaking and workplace communication.
      </p>
    </div>
  </div>
</section>
{/* Contact Section */}
<section
  id="contact"
  style={{
    background: "#0B1120",
    padding: "100px 80px",
    color: "white",
    textAlign: "center",
  }}
>
  <h2
    style={{
      color: "#14B8A6",
      fontSize: "3rem",
      marginBottom: "20px",
    }}
  >
    Contact Me
  </h2>

  <p
    style={{
      color: "#CBD5E1",
      marginBottom: "50px",
      fontSize: "1.1rem",
    }}
  >
    Feel free to connect with me for opportunities,
    collaborations, or discussions.
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "25px",
    }}
  >
    <div
      style={{
        width: "300px",
        padding: "25px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3>Email</h3>
<a
  href="mailto:fazeelamuskan12@gmail.com"
  style={{
    color: "#14B8A6",
    textDecoration: "none",
  }}
>
  fazeelamuskan12@gmail.com
</a>
    </div>

    <div
      style={{
        width: "300px",
        padding: "25px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3>GitHub</h3>
      <a
        href="https://github.com/mahiya2"
        target="_blank"
        rel="noreferrer"
        style={{
          color: "#14B8A6",
          textDecoration: "none",
        }}
      >
        github.com/mahiya2
      </a>
    </div>

    <div
      style={{
        width: "300px",
        padding: "25px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3>LinkedIn</h3>
      <a
        href="https://www.linkedin.com/in/fazeela-muskan-a8146134b/"
        target="_blank"
        rel="noreferrer"
        style={{
          color: "#14B8A6",
          textDecoration: "none",
        }}
      >
        Connect with me
      </a>
    </div>
  </div>
</section>
<footer
  style={{
    background: "#020617",
    color: "#CBD5E1",
    textAlign: "center",
    padding: "25px",
  }}
>
© 2026 Fazeela Muskan. Crafted with React.js and passion for development.
</footer>
    </>
  );
}

export default App;