import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Play,
  Send,
  Youtube,
} from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import ThreeSceneLoader from "@/components/ThreeSceneLoader";
import ScrollReveal from "@/components/ScrollReveal";

const projects = [
  {
    number: "01",
    category: "Featured · Open-source mobile app",
    title: "Mashhad Metro",
    description:
      "A free, open-source guide to Mashhad’s metro system, with an interactive map, station and facility details, multi-line support, and offline access.",
    image: null,
    href: "https://github.com/MashhadMetro/mashhad-metro",
    featured: true,
    technologies: ["Flutter", "Dart", "Riverpod", "OpenStreetMap"],
    related: {
      label: "Mashhad Metro station data",
      href: "https://github.com/shahriaarrr/mashhad-metro-data",
    },
  },
  {
    number: "02",
    category: "Developer tool · Go",
    title: "Tasky",
    description:
      "A lightweight command-line companion for capturing tasks and keeping a to-do list organized.",
    image: "/work/tasky.jpeg",
    alt: "Tasky command-line application",
    href: "https://github.com/shahriaarrr/tasky",
    technologies: ["Go"],
  },
  {
    number: "03",
    category: "Community · Python",
    title: "Discord Admin Bot",
    description:
      "A moderation bot with practical tools that help server teams keep their communities in order.",
    image: "/work/discord.jpeg",
    alt: "Discord administration bot project",
    href: "https://github.com/shahriaarrr/discordbot",
    technologies: ["Python", "discord.py"],
  },
  {
    number: "04",
    category: "Backend · Go",
    title: "JWT Authentication",
    description:
      "A Go authentication service built around JWT and a clear MVC structure.",
    image: "/work/auth.jpeg",
    alt: "JWT authentication system project",
    href: "https://github.com/shahriaarrr/goAuthSystem",
    technologies: ["Go", "Gin", "GORM", "PostgreSQL"],
  },
  {
    number: "05",
    category: "Web app · Django",
    title: "SHAHZAM",
    description:
      "A Django-powered microblog for sharing short posts and following conversations.",
    image: "/work/SHAZAM.jpeg",
    alt: "Shahzam microblog project",
    href: "https://github.com/shahriaarrr/SHAZAM",
    technologies: ["Python", "Django", "SQLite"],
  },
];

const skills = [
  "Python",
  "Go",
  "Java",
  "JavaScript",
  "TypeScript",
  "Django",
  "Django REST",
  "Express",
  "NumPy",
  "Flutter",
  "Riverpod",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Linux",
  "Git",
];

const videos = [
  {
    category: "GitHub · Profile design",
    title: "Make Your GitHub Profile Stand Out",
    subtitle: "Design Your GitHub Profile",
    description:
      "A practical walkthrough of making a GitHub profile feel more polished.",
    image: "/youtube-github-profile.jpg",
    href: "https://www.youtube.com/watch?v=OxOqVeEQZJY",
  },
  {
    category: "Computer science · CS50",
    title: "What Is CS50?",
    subtitle: "Introduction to CS50",
    description:
      "An introduction to CS50 and the ideas behind Harvard’s computer science course.",
    image: "/youtube-cs50.jpg",
    href: "https://www.youtube.com/watch?v=-H2gCvIuCpo",
  },
];

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero shell" id="home">
        <ScrollReveal className="hero-copy" amount={0.05}>
          <div className="availability">
            <span className="availability-dot" />
            Open to select projects
          </div>
          <p className="eyebrow hero-eyebrow">BACKEND DEVELOPER · BUILDER</p>
          <h1>
            I build useful
            <br />
            things for the <span>world.</span>
          </h1>
          <p className="hero-description">
            Hey, I’m Shahriar — a master’s student in Computer Engineering building
            reliable backends, mobile apps, and open-source tools.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="/resume.pdf" download>
              Download résumé <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="social-links" aria-label="Social links">
            <a
              href="https://github.com/shahriaarrr"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={19} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/shahriaarrr/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={19} aria-hidden="true" />
            </a>
            <a
              href="https://www.youtube.com/@shahriaarrr"
              aria-label="YouTube"
              target="_blank"
              rel="noreferrer"
            >
              <Youtube size={19} aria-hidden="true" />
            </a>
            <a
              href="https://t.me/shahriaarrr12"
              aria-label="Telegram"
              target="_blank"
              rel="noreferrer"
            >
              <Send size={18} aria-hidden="true" />
            </a>
            <a href="mailto:shahriaarrr@gmail.com" aria-label="Email Shahriar">
              <Mail size={19} aria-hidden="true" />
            </a>
            <span className="social-note">Find me around the web</span>
          </div>
        </ScrollReveal>

        <div className="hero-visual">
          <div className="visual-glow" />
          <ThreeSceneLoader />
          <div className="portrait-frame">
            <Image
              src="/personal.png"
              alt="Portrait of Shahriar Ghasempour"
              fill
              priority
              sizes="(max-width: 760px) 82vw, (max-width: 1100px) 46vw, 490px"
              className="portrait-image"
            />
          </div>
          <div className="portrait-caption">
            <span className="caption-mark" />
            <span>Shahriar Ghasempour</span>
            <span className="caption-role">Developer</span>
          </div>
          <div className="visual-index" aria-hidden="true">
            <span>01</span> / 05
          </div>
        </div>

        <a className="scroll-cue" href="#about">
          <span>Scroll to explore</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>

      <section className="work-section section shell" id="work">
        <ScrollReveal className="section-topline" amount={0.35}>
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="A few things I’ve built."
          >
            Small, focused projects where clean architecture meets practical
            problem-solving.
          </SectionHeading>
          <span className="section-count">
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </ScrollReveal>
        <div className="project-grid">
          {projects.map((project) => (
            <ScrollReveal
              className="project-reveal"
              delay={project.featured ? 0 : Number(project.number) * 0.035}
              amount={0.12}
              key={project.number}
            >
              <article
                className={`project-card${project.featured ? " project-card-featured" : ""}`}
              >
              <a
                className="project-image-link"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <div className="project-image">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 560px"
                    />
                  ) : (
                    <div className="metro-showcase" aria-label="Mashhad Metro app preview">
                      <div className="metro-showcase-glow" />
                      <Image
                        src="/mashhad-metro.png"
                        alt="Mashhad Metro app logo"
                        width={112}
                        height={112}
                        className="metro-logo"
                      />
                      <Image
                        src="/mashhad-metro-1.png"
                        alt="Mashhad Metro lines screen"
                        width={180}
                        height={330}
                        className="metro-phone metro-phone-left"
                      />
                      <Image
                        src="/mashhad-metro-4.png"
                        alt="Mashhad Metro map screen"
                        width={180}
                        height={330}
                        className="metro-phone metro-phone-right"
                      />
                      <div className="metro-showcase-caption">
                        <span>OFFLINE MAP</span>
                        <span>3 METRO LINES</span>
                      </div>
                    </div>
                  )}
                  <span className="project-open">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </a>
              <div className="project-meta">
                <span>{project.category}</span>
                <span>{project.number}</span>
              </div>
              <h3>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className={project.featured ? "featured-project-title" : ""}
                >
                  {project.title}
                </a>
              </h3>
              <p>{project.description}</p>
              <ul className="project-tech" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              {project.related && (
                <a
                  className="project-related"
                  href={project.related.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.related.label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="about-section section shell" id="about">
        <ScrollReveal className="about-layout" amount={0.22}>
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious by nature.">
            I’m a master’s student in Computer Engineering who enjoys building
            useful software, contributing to open source, and learning how
            technology can solve everyday problems.
          </SectionHeading>
          <div className="about-details">
            <div className="detail-card">
              <span className="detail-number">01</span>
              <div>
                <h3>How I work</h3>
                <p>
                  I care about clear communication, maintainable code, and
                  shipping things that solve real problems.
                </p>
              </div>
            </div>
            <div className="detail-card">
              <span className="detail-number">02</span>
              <div>
                <h3>Education</h3>
                <p>
                  Master’s student in Computer Engineering.
                </p>
              </div>
            </div>
            <div className="detail-card">
              <span className="detail-number">03</span>
              <div>
                <h3>Outside the editor</h3>
                <p>
                  I’m interested in AI, books, music production, and the craft
                  of software engineering.
                </p>
              </div>
            </div>
            <Link className="text-link" href="/resume">
              Download my résumé <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <section className="services-section section shell" id="services">
        <ScrollReveal className="section-topline" amount={0.35}>
          <SectionHeading
            eyebrow="HOW I CAN HELP"
            title="From idea to reliable software."
          >
            Practical development for products that need a thoughtful, dependable
            technical foundation.
          </SectionHeading>
        </ScrollReveal>
        <ScrollReveal className="services-grid" amount={0.15}>
          <article className="service-card">
            <span>01</span>
            <h3>Backend development</h3>
            <p>
              APIs, authentication, and data-focused services designed to stay
              clear as your product grows.
            </p>
          </article>
          <article className="service-card">
            <span>02</span>
            <h3>Web applications</h3>
            <p>
              Useful Django applications built around real workflows, with
              maintainability in mind.
            </p>
          </article>
          <article className="service-card">
            <span>03</span>
            <h3>Discord bots</h3>
            <p>
              Community tools and server automations shaped around the way your
              team works.
            </p>
          </article>
        </ScrollReveal>
      </section>

      <section className="channel-section section shell" id="channel">
        <ScrollReveal className="channel-layout" amount={0.12}>
          <div className="channel-copy">
            <div className="channel-brand">
              <FaYoutube aria-hidden="true" />
              <p className="eyebrow">YOUTUBE CHANNEL</p>
            </div>
            <h2>Sharing what I learn.</h2>
            <p>
              Videos on programming, open source, and the ideas behind
              technology—shared as I learn and build.
            </p>
            <a
              className="button button-quiet channel-button"
              href="https://www.youtube.com/@shahriaarrr"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube aria-hidden="true" />
              Visit my YouTube channel
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <a
            className="channel-preview"
            href="https://www.youtube.com/@shahriaarrr"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Shahriar’s YouTube channel"
          >
            <Image
              src="/youtube-channel.png"
              alt="Screenshot of Shahriar’s YouTube channel and recent videos"
              fill
              sizes="(max-width: 760px) 100vw, 55vw"
            />
            <span className="channel-preview-caption">
              <FaYoutube aria-hidden="true" />
              youtube.com/@shahriaarrr
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
          <div className="channel-videos" aria-label="Featured YouTube videos">
            {videos.map((video) => (
              <article className="youtube-video-card" key={video.href}>
                <a
                  className="youtube-video-link"
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Watch ${video.title} on YouTube`}
                >
                  <div className="youtube-video-thumbnail">
                    <Image
                      src={video.image}
                      alt=""
                      fill
                      sizes="(max-width: 760px) 100vw, 45vw"
                    />
                    <span className="youtube-play" aria-hidden="true">
                      <Play size={18} fill="currentColor" />
                    </span>
                  </div>
                  <div className="youtube-video-copy">
                    <p className="youtube-video-category">{video.category}</p>
                    <h3>{video.title}</h3>
                    <p className="youtube-video-description">
                      {video.description}
                    </p>
                    <span className="youtube-video-watch">
                      Watch on YouTube <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </article>
            ))}
          </div>
          <div className="channel-writing">
            <div className="channel-writing-heading">
              <p className="eyebrow">MORE FROM ME</p>
              <h3>Notes from the journey.</h3>
            </div>
            <div className="writing-grid" aria-label="Selected writing">
              <a
                href="https://duckboard.net/a-miracle-called-n8n/"
                target="_blank"
                rel="noreferrer"
                className="writing-card"
              >
                <span>Automation</span>
                <h3>A miracle called n8n</h3>
                <p>
                  Exploring automation as a practical way to remove repetitive
                  work.
                </p>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href="https://duckboard.net/an-opportunity-to-contribute-to-the-open-source-world/"
                target="_blank"
                rel="noreferrer"
                className="writing-card"
              >
                <span>Open source</span>
                <h3>Hacktoberfest 2024</h3>
                <p>
                  A guide to contributing to open-source projects throughout
                  the year.
                </p>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href="https://duckboard.net/security-tips-that-we-must-follow-in-django/"
                target="_blank"
                rel="noreferrer"
                className="writing-card"
              >
                <span>Django</span>
                <h3>Security essentials</h3>
                <p>
                  Core security practices for building safer Django
                  applications.
                </p>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="skills-section section shell" id="skills">
        <div className="skills-layout">
          <SectionHeading eyebrow="MY TOOLKIT" title="Tools I reach for.">
            A practical stack for building, shipping, and maintaining software.
          </SectionHeading>
          <ul className="skill-list" aria-label="Technical skills and tools">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <p className="skills-exploring">
          Currently exploring <span>Bun · FastAPI · NestJS</span>
        </p>
      </section>

      <section className="contact-section section shell" id="contact">
        <div className="contact-card">
          <div>
            <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
            <h2>Let’s make it happen.</h2>
            <p className="contact-copy">
              Have a project, an opportunity, or just want to say hello? My
              inbox is open.
            </p>
          </div>
          <a className="button button-light" href="mailto:shahriaarrr@gmail.com">
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="site-footer shell">
        <Link
          className="footer-brand"
          href="#home"
          aria-label="Shahriar Ghasempour, back to top"
        >
          <Image src="/logo.png" alt="" width={40} height={40} />
        </Link>
        <p>Designed and built by Shahriar Ghasempour.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
