import profile from "./assets/Profile.jpeg";
import "./App.css";
import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiJavascript,
  SiMongodb,
  SiPython,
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
  <a href="#certifications">Certifications</a>
  <a href="#achievements">Achievements</a>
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
    whiteSpace: "normal",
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
  I am a B.Tech Computer Science and Engineering (Data Science)
  student with a strong interest in software development.
  I have hands-on experience with Java, React.js, Spring Boot,
  MERN Stack, MySQL and MongoDB. I enjoy building practical
  applications, solving problems and continuously learning
  new technologies.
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
I am Fazeela Muskan, currently pursuing B.Tech in Computer Science
and Engineering (Data Science) from Mother Theresa Institute of
Engineering and Technology with a CGPA of 9.08. I am interested
in software development and have a strong foundation in Java,
React.js, Spring Boot, MySQL and MongoDB. I enjoy building
practical applications, working with new technologies and
continuously improving my technical and problem-solving skills.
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
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiPython />, name: "Python" },
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <SiJavascript />, name: "JavaScript" },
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
  Automation of Travel Agency
</h3>

     <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
  Developed a vehicle booking management system with
  booking, cancellation and route management
  functionalities.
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
  Developed an application to track and analyze daily
  expenses with an AI Assistant. Users can visualize
  spending patterns and manage finances efficiently
  through a responsive interface.
</p>

    <p style={{ marginTop: "15px" }}>
  React.js • Node.js • Express.js • MongoDB • Groq AI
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
    AI Interview Preparation Platform
  </h3>

  <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
    Developed an AI-powered interview preparation platform
    featuring resume analysis, mock interviews, performance
    analytics and leaderboard functionality.
  </p>

  <p style={{ marginTop: "15px" }}>
    React.js • Node.js • Express.js • MongoDB • Groq API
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
  Importance of communication, communication barriers,
  verbal and non-verbal communication.
</p>
    </div>
  </div>
</section>
{/* Achievements Section */}
<section
  id="achievements"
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
    Achievements & Activities
  </h2>

  <p
    style={{
      color: "#CBD5E1",
      marginBottom: "50px",
    }}
  >
    Highlights from my academic and co-curricular journey.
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
        width: "300px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        Data Science Workshop
      </h3>

      <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
        Participated in a Data Science workshop and gained
        exposure to data science concepts and applications.
      </p>
    </div>

    <div
      style={{
        width: "300px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        Debate Competition
      </h3>

      <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
        Secured first prize in a debate competition,
        demonstrating communication and public speaking skills.
      </p>
    </div>

    <div
      style={{
        width: "300px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(20,184,166,0.2)",
      }}
    >
      <h3 style={{ color: "#14B8A6" }}>
        Blockchain Research Paper
      </h3>

      <p style={{ marginTop: "15px", color: "#CBD5E1" }}>
        Presented a research paper on Blockchain at
        DATASTORM-2K26 at Kuppam Engineering College.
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