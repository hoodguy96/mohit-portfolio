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
  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: "blur(5px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <>
      <section className="hero introduction container" id="home">
        <motion.div className="hero-copy" {...enter(0.08)}>
          <motion.p className="hero-role" {...enter(0.12)}>Java Backend Developer</motion.p>
          <motion.h1 {...enter(0.18)}>Building reliable systems behind the screen.</motion.h1>
          <motion.p className="hero-description" {...enter(0.26)}>
            I’m Mohit Jha — a Java backend developer with over five years of
            experience creating dependable services, APIs, and applications.
          </motion.p>
          <motion.p className="hero-approach" {...enter(0.34)}>
            Thoughtful architecture. Clear interfaces. Focused implementation.
          </motion.p>
          <motion.div className="hero-actions" {...enter(0.42)}>
            <a className="button button--primary" href="#experience">
              Explore my work <Icon name="arrow" />
            </a>
            <a className="text-link" href="#about">
              About me <Icon name="arrow" />
            </a>
          </motion.div>
        </motion.div>

        <motion.figure className="hero-profile" {...enter(0.32)}>
          <div className="hero-profile__image">
            <img
              src={`${basePath}Mohit_Jha.jpeg`}
              alt="Mohit Jha, Java backend developer"
            />
          </div>
          <figcaption className="hero-profile__caption">
            <strong>Pune, India · Java · Spring Boot</strong>
          </figcaption>
        </motion.figure>
      </section>

      <nav className="hero-index container" aria-label="Portfolio highlights">
        <a href="#experience">
          <strong>Experience</strong>
          <span>5+ years · Cognizant</span>
          <Icon name="arrow" />
        </a>
        <a href="#skills">
          <strong>Specialization</strong>
          <span>Java, Spring Boot, and APIs</span>
          <Icon name="arrow" />
        </a>
        <a href="#projects">
          <strong>Selected work</strong>
          <span>Backend and application projects</span>
          <Icon name="arrow" />
        </a>
      </nav>
    </>
  );
}

function About() {
  return (
    <section className="section about-section container" id="about">
      <Reveal className="about-heading">
        <p className="about-kicker">About</p>
        <h2>I build the systems that make applications dependable.</h2>
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-intro">
          <p>
            I turn complex requirements into clear, maintainable backend systems.
            My work spans API development, application leadership, production
            fixes, and software delivery.
          </p>
          <p>
            Across five-plus years of experience, I’ve worked with Java, Spring
            Boot, Spring Framework, JPA, microservices, and distributed systems.
          </p>
        </Reveal>
        <Reveal className="about-principles">
          <div>
            <span>01</span>
            <p>Make the architecture intentional.</p>
          </div>
          <div>
            <span>02</span>
            <p>Keep interfaces clear and predictable.</p>
          </div>
          <div>
            <span>03</span>
            <p>Focus implementation on the real problem.</p>
          </div>
        </Reveal>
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
            <span className="contact-detail__label">Email</span>
            <strong>jha.mohit349@gmail.com</strong>
          </a>
          <a className="contact-detail" href="tel:+917504435059">
            <span className="contact-detail__label">Phone</span>
            <strong>+91 7504435059</strong>
          </a>
          <a
            className="contact-detail"
            href="https://www.linkedin.com/in/jha-mohit"
          >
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
  const personalSpace = currentPath === personalPath;

  return (
    <>
      <Navbar personalSpace={personalSpace} />
      <main>{personalSpace ? <PersonalSpace /> : <PortfolioHome />}</main>
      <Footer personalSpace={personalSpace} />
    </>
  );
}
