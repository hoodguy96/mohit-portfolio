import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./components/Icon";
import { Navbar } from "./components/Navbar";
import { Reveal } from "./components/Reveal";
import { SectionHeading } from "./components/SectionHeading";

const basePath = import.meta.env.BASE_URL;

const skills = [
  {
    group: "Languages",
    items: ["Java"],
  },
  {
    group: "Frameworks & APIs",
    items: ["Spring Boot", "Spring Framework", "Microservices", "JPA", "REST", "SOAP"],
  },
  {
    group: "Data & messaging",
    items: ["MongoDB", "PostgreSQL", "Kafka", "JDBC"],
  },
  {
    group: "Delivery & testing",
    items: ["Jenkins", "Docker", "JUnit", "Agile"],
  },
  {
    group: "Systems focus",
    items: ["Distributed systems", "Backend engineering"],
  },
];

const experience = [
  {
    employer: "Cognizant",
    role: "Product Specialist · Java Backend Developer",
    period: "Jan 2023 – Present",
    focus: "Web applications",
    highlights: [
      "Worked with Product teams to translate requirements and business specifications.",
      "Led application work with clients, resolved Veracode findings, and fixed critical bugs.",
      "Received a Coral Award and multiple client appreciations.",
    ],
  },
  {
    employer: "Cognizant",
    role: "Product Specialist · Java Backend Developer",
    period: "Feb 2022 – Dec 2022",
    focus: "Mobile applications",
    highlights: [
      "Built an Apple Wallet pass with Java and Spring Boot, supporting API-triggered downloads and dynamic updates.",
      "Handled production incidents and bug fixes, and contributed to backlog grooming.",
    ],
  },
  {
    employer: "Cognizant",
    role: "Jr. Product Specialist · Java Backend Developer",
    period: "Sep 2019 – Jan 2022",
    focus: "APIs & delivery",
    highlights: [
      "Developed client-specific APIs using Java, Spring Boot, and microservices.",
      "Deployed with Docker and Jenkins, and configured CI/CD pipelines.",
    ],
  },
  {
    employer: "Cognizant",
    role: "Intern · Banking Application Development",
    period: "Jan 2019 – May 2019",
    focus: "Banking application",
    highlights: [
      "Built a banking application with Java, HTML, CSS, JavaScript, and JDBC.",
      "Implemented JWT authentication and a new-account application flow.",
    ],
  },
];

const projects = [
  {
    title: "Apple Wallet Pass",
    context: "Mobile application · Cognizant",
    description:
      "Created a Java and Spring Boot wallet pass with API-triggered downloads and dynamic data updates.",
    technologies: ["Java", "Spring Boot", "APIs"],
  },
  {
    title: "Banking Application",
    context: "Internship · Cognizant",
    description:
      "Developed a banking application with JWT login and a customer flow for opening a new account.",
    technologies: ["Java", "JDBC", "JWT", "HTML", "CSS", "JavaScript"],
  },
];

const certifications = [
  "Certified SAFe® Practitioner",
  "Generative AI Fundamentals Associate",
];

const galleryImages = [
  {
    src: `${basePath}halong_bay.jpg`,
    alt: "Sunset over limestone islands at Ha Long Bay",
    className: "gallery-card--bay",
    label: "Ha Long Bay",
  },
  {
    src: `${basePath}sanctuary_of_truth.jpg`,
    alt: "The Sanctuary of Truth beside the sea",
    className: "gallery-card--sanctuary",
    label: "Sanctuary of Truth",
  },
  {
    src: `${basePath}bana_hills.jpg`,
    alt: "The Golden Bridge at Ba Na Hills held by stone hands",
    className: "gallery-card--bana",
    label: "Ba Na Hills",
  },
];

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <>
      <section className="hero hero--intro" id="home">
        <motion.div
          className="hero-intro__orb hero-intro__orb--one"
          animate={reduceMotion ? undefined : { y: [0, -16, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-intro__orb hero-intro__orb--two"
          animate={reduceMotion ? undefined : { y: [0, 14, 0], x: [0, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="hero-intro hero-intro--spotlight container">
          <motion.div
            className="hero-intro__portrait"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.82, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-intro__portrait-ring">
              <img src={`${basePath}Mohit_Jha.jpeg`} alt="Mohit Jha" />
            </div>
          </motion.div>

          <motion.p
            className="hero-intro__eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Hello, I'm
          </motion.p>
          <motion.h1
            className="hero-intro__name"
            initial={reduceMotion ? false : { opacity: 0, y: 34, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            Mohit Jha
          </motion.h1>
          <motion.p
            className="hero-intro__description"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            A Java backend developer crafting reliable applications, APIs, and distributed systems with precision and purpose.
          </motion.p>
          <motion.div
            className="hero-intro__actions"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.82 }}
          >
            <a className="button button--primary" href="#contact">Get in touch</a>
            <a className="button hero-intro__secondary" href="#experience">
              View my work <Icon name="arrow" />
            </a>
          </motion.div>
        </div>
      </section>

      <nav className="hero-index container" aria-label="Portfolio highlights">
        <a href="#skills">
          <strong>Backend skills</strong>
          <span>Java, Spring Boot, and APIs</span>
          <Icon name="arrow" />
        </a>
        <a href="#experience">
          <strong>Experience</strong>
          <span>5+ years · Cognizant</span>
          <Icon name="arrow" />
        </a>
        <a href="#about">
          <strong>Approach</strong>
          <span>How I think about backend work</span>
          <Icon name="arrow" />
        </a>
      </nav>
    </>
  );
}

function About() {
  return (
    <section className="section section--about container" id="about">
      <SectionHeading
        title="A thoughtful approach to backend work."
        description="The principles behind how I build, lead, and improve software."
      />
      <div className="about-grid">
        <Reveal className="about-intro">
          <p className="about-lead">
            I turn complex requirements into dependable, well-structured systems.
          </p>
          <p>
            My work spans Java application development, REST APIs, microservices,
            production incident resolution, and application leadership across web
            and mobile products.
          </p>
          <p>
            Over five years, I have worked with Java, Spring Boot, Spring Framework,
            JPA, Kafka, PostgreSQL, and MongoDB. I care about the details that make
            software understandable, resilient, and ready to evolve.
          </p>
        </Reveal>
        <motion.aside
          className="about-note"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="about-note__index">01</span>
          <h3>Working principle</h3>
          <p>
            Keep the architecture intentional, the interfaces clear, and the
            implementation focused on solving the right problem.
          </p>
        </motion.aside>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section section--soft" id="experience">
      <div className="container">
        <SectionHeading
          title="Professional experience"
          description="Java backend roles across web, mobile, API, and banking applications."
        />
        <div className="experience-list">
          {experience.map((entry) => (
            <Reveal
              className="experience-entry"
              key={`${entry.employer}-${entry.period}`}
            >
              <div className="experience-entry__meta">
                <strong>{entry.employer}</strong>
                <span>{entry.period}</span>
              </div>
              <div className="experience-entry__detail">
                <div className="experience-entry__heading">
                  <h3>{entry.role}</h3>
                  <span>{entry.focus}</span>
                </div>
                <ul>
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section container" id="skills">
      <SectionHeading
        title="Technical skills"
        description="A focused set of technologies for backend services and distributed systems."
      />
      <div className="skills-showcase">
        <Reveal className="skills-feature">
          <h3>{skills[0].items[0]}</h3>
        </Reveal>
        <div className="skills-groups">
          {skills.slice(1).map((skill) => (
            <Reveal
              className={`skill-group${
                skill.group === "Frameworks & APIs" ? " skill-group--wide" : ""
              }`}
              key={skill.group}
            >
              <h3>{skill.group}</h3>
              <ul>
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section--soft" id="projects">
      <div className="container">
        <SectionHeading
          title="Selected work"
          description="Selected application work described in my resume."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <Reveal className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <span className="project-card__context">{project.context}</span>
              <p>{project.description}</p>
              <ul>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section container" id="education">
      <SectionHeading
        title="Education & certifications"
        description="Academic background and professional credentials."
      />
      <div className="credentials-grid">
        <Reveal className="education-card">
          <h3>Kalinga Institute of Industrial Technologies</h3>
          <p>B.Tech · Electronics & Telecommunications Engineering</p>
          <span className="credential-period">July 2015 – July 2019</span>
        </Reveal>
        <Reveal className="certification-card">
          <h3>Certifications</h3>
          <ul>
            {certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function PersonalSpace() {
  return (
    <section className="section personal-space">
      <div className="container">
        <a className="personal-space__back text-link" href={basePath}>
          Back to portfolio
        </a>
        <SectionHeading
          title="Personal space"
          description="Photography from Ha Long Bay, the Sanctuary of Truth, and Ba Na Hills."
        />
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <Reveal className={`gallery-card ${image.className}`} key={image.label}>
              <div className="gallery-card__image">
                <img src={image.src} alt={image.alt} />
              </div>
              <h3>{image.label}</h3>
            </Reveal>
          ))}
        </div>
        <p className="gallery-note">Photography by Mohit Jha</p>
      </div>
    </section>
  );
}

function Beyond() {
  return (
    <section className="section section--soft" id="beyond">
      <div className="container">
        <SectionHeading
          title="Beyond the code"
          description="A few things that keep me curious and focused."
        />
        <div className="interests-list">
          <Reveal className="interest">
            <h3>Photography</h3>
            <p>
              One of my personal interests, with the photo gallery kept in its
              own space.
            </p>
            <a className="interest__link" href={`${basePath}personal`}>
              Visit personal space <Icon name="arrow" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading
          title="Contact"
          description="Reach me about backend roles and collaboration."
        />
        <div className="contact-details">
          <a className="contact-detail" href="mailto:jha.mohit349@gmail.com">
            <Icon className="contact-detail__icon" name="mail" />
            <span className="contact-detail__label">Email</span>
            <strong>jha.mohit349@gmail.com</strong>
          </a>
          <a className="contact-detail" href="tel:+917504435059">
            <Icon className="contact-detail__icon" name="phone" />
            <span className="contact-detail__label">Phone</span>
            <strong>+91 7504435059</strong>
          </a>
          <a
            className="contact-detail"
            href="https://www.linkedin.com/in/jha-mohit"
          >
            <Icon className="contact-detail__icon" name="linkedin" />
            <span className="contact-detail__label">LinkedIn</span>
            <strong>linkedin.com/in/jha-mohit</strong>
          </a>
        </div>
        <p className="contact-location">
          <span>Pune, India</span>
          <span className="contact-availability">Open to relocation</span>
        </p>
      </div>
    </section>
  );
}

function Footer({ personalSpace }: { personalSpace: boolean }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark" href={personalSpace ? basePath : "#home"}>
          Mohit Jha
        </a>
        <span>Personal portfolio · © {new Date().getFullYear()} Mohit Jha</span>
        <a className="footer-top" href={personalSpace ? basePath : "#home"}>
          {personalSpace ? "Back to portfolio" : "Back to top"}
          {!personalSpace && <Icon name="arrowUp" />}
        </a>
      </div>
    </footer>
  );
}

function PortfolioHome() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Beyond />
      <Contact />
    </>
  );
}

export default function App() {
  const personalPath = `${basePath}personal`.replace(/\/+$/, "");
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const routeSegment = currentPath.split("/").filter(Boolean).at(-1);
  const personalSpace = currentPath === personalPath || routeSegment === "personal";

  return (
    <>
      <Navbar personalSpace={personalSpace} />
      <main>{personalSpace ? <PersonalSpace /> : <PortfolioHome />}</main>
      <Footer personalSpace={personalSpace} />
    </>
  );
}
