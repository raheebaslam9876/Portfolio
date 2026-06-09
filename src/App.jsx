import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Link2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

const navItems = ["Work", "Experience", "Expertise", "About"];

const projects = [
  {
    title: "PoundSqueeze",
    type: "Commerce intelligence",
    description:
      "Price-comparison web platform and browser extension that turns live product data into useful savings insights.",
    stack: ["Web app", "Browser extension", "Oxylabs", "Scraping APIs"],
    link: "https://poundsqueeze.co.uk/",
    featured: true,
    tone: "amber",
  },
  {
    title: "Defy Funding",
    type: "Fintech platform",
    description:
      "A modern funding product focused on clear financial workflows, responsive customer journeys, and dependable product engineering.",
    stack: ["Fintech", "React", "Product engineering"],
    link: "https://defyfunding.io",
    featured: true,
    tone: "blue",
  },
  {
    title: "Tadweer IWM",
    type: "Government waste operations",
    description:
      "Real-time waste management platform with IoT vehicle tracking, Leaflet routing, operational analytics, and AI video telematics.",
    stack: ["Vue.js", "React", "Node.js", "Leaflet", "IoT"],
    link: "https://iwmp.fams.dev",
    featured: true,
    tone: "cyan",
  },
  {
    title: "FAMS",
    type: "Enterprise fleet management",
    description:
      "Large-scale fleet operations system supporting real-time vehicle monitoring, routing, dashboards, and management workflows.",
    stack: ["Vue.js", "React", "Node.js", "Real-time data"],
    link: "https://fams.com",
    featured: true,
    tone: "coral",
  },
  {
    title: "Avispets",
    type: "Pet care application",
    description:
      "A digital product focused on making pet-related services and everyday care easier to access and manage.",
    stack: ["Product engineering", "Web application"],
    featured: false,
    tone: "lime",
  },
  {
    title: "NextUp",
    type: "Web3 marketplace",
    description:
      "NFT marketplace with Polygon smart contracts, IPFS minting, Redux state management, Firebase, and Stripe payments.",
    stack: ["Next.js", "Node.js", "Web3", "IPFS", "Stripe"],
    link: "https://nextup.xyz",
    featured: false,
    tone: "cyan",
  },
  {
    title: "Eva Events",
    type: "Global events platform",
    description:
      "Event discovery and management experience with scheduling, real-time notifications, and secure authentication.",
    stack: ["React", "Next.js", "AWS", "Firebase", "Supabase"],
    link: "https://evaevents.com",
    featured: false,
    tone: "amber",
  },
  {
    title: "Riley's Alert",
    type: "Safety mobile application",
    description:
      "Secure emergency-alert backend with contacts, push notifications, video storage, subscriptions, and payment processing.",
    stack: ["NestJS", "TypeScript", "Prisma", "AWS S3"],
    featured: false,
    tone: "coral",
  },
  {
    title: "Repo App",
    type: "Lost and found platform",
    description:
      "Extended an established lost-and-found product with international shipping and targeted frontend and backend fixes.",
    stack: ["React", "Node.js", "EasyPost", "AWS", "Firebase"],
    link: "https://repoapp.com",
    featured: false,
    tone: "lime",
  },
  {
    title: "Mama Says",
    type: "Smart reminder application",
    description:
      "Scheduled reminder platform with a React interface, Django backend, Twilio SMS delivery, and response webhooks.",
    stack: ["React", "Django", "Twilio"],
    featured: false,
    tone: "amber",
  },
  {
    title: "Trloop",
    type: "Cross-platform mobile app",
    description:
      "React Native application using bridgeless architecture to reduce native-to-JavaScript latency.",
    stack: ["React Native", "Bridgeless architecture"],
    featured: false,
    tone: "cyan",
  },
  {
    title: "Chinese Medicine",
    type: "Healthcare web platform",
    description:
      "A repository-backed digital platform supporting Chinese medicine content, services, and user-facing healthcare workflows.",
    stack: ["Web application", "Healthcare", "Frontend"],
    link: "https://github.com/mmigprogrammer/mmig_chinese_medicine",
    featured: false,
    tone: "blue",
  },
  {
    title: "Peacora",
    type: "Jewellery commerce",
    description:
      "A polished jewellery-focused commerce experience designed around product discovery, visual merchandising, and conversion.",
    stack: ["E-commerce", "Jewellery", "Responsive UI"],
    link: "https://github.com/sameerspace/peacora",
    featured: false,
    tone: "coral",
  },
  {
    title: "WIE Studio",
    type: "Creative design platform",
    description:
      "A Canva-style creative application with an interactive editing experience and reusable design workflows.",
    stack: ["React", "Creative tools", "Interactive editor"],
    link: "https://github.com/Ammarhussain786135/wie-client",
    featured: false,
    tone: "cyan",
  },
  {
    title: "Private AI Platform",
    type: "Confidential client product",
    description:
      "A production AI-enabled platform delivered under NDA, combining intelligent workflows with scalable full-stack architecture.",
    stack: ["Applied AI", "Full stack", "Private"],
    featured: false,
    tone: "lime",
  },
  {
    title: "Private Operations Suite",
    type: "Confidential enterprise system",
    description:
      "An internal operations product built for complex business workflows, secure data access, and reliable day-to-day use.",
    stack: ["Enterprise", "Operations", "Private"],
    featured: false,
    tone: "amber",
  },
];

const experience = [
  {
    role: "Senior Software Engineer",
    company: "Voltro by FalkenHerz",
    location: "Gulberg, Lahore",
    dates: "Jun 2025 — Jun 2026",
    details:
      "Led government-scale fleet and waste platforms for Dubai clients, built AI telematics workflows, integrated LLM tooling, and mentored junior engineers.",
  },
  {
    role: "Senior Software Engineer",
    company: "NKU Technologies",
    location: "Zaman Park, Lahore",
    dates: "Jul 2024 — Jun 2025",
    details:
      "Designed scalable NestJS backends and React/Next.js products, reviewed pull requests, mentored engineers, and aligned delivery across product and engineering.",
  },
  {
    role: "Software Engineer",
    company: "LOGICON",
    location: "Lahore",
    dates: "Jan 2022 — May 2024",
    details:
      "Delivered MERN and Next.js products, blockchain integrations, AWS storage, payment systems, and responsive interfaces across multiple client projects.",
  },
];

const skills = [
  {
    label: "Frontend",
    items: "React, Next.js, Vue, Nuxt, Svelte, React Native, TypeScript, Redux, Tailwind",
  },
  {
    label: "Backend",
    items: "Node.js, NestJS, Express, Django, REST, GraphQL, real-time systems",
  },
  {
    label: "AI & automation",
    items: "OpenAI API, Claude Code, MCP servers, LLM integration, AI telematics, video streams",
  },
  {
    label: "Data & cloud",
    items: "MongoDB, PostgreSQL, Supabase, Firebase, Prisma, AWS, Docker",
  },
  {
    label: "Specialized",
    items: "Web3, Polygon, IPFS, Stripe, Twilio, scraping APIs, IoT, Leaflet",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [showAll]);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Raheeb Aslam, home">
          RA<span>.</span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <a className="nav-contact" href="mailto:raheebaslam786@gmail.com">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
        </nav>
        <button
          className="icon-button menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <img className="hero-image" src="/assets/systems-hero.png" alt="" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="availability">
              <span />
              Available for the next challenge
            </div>
            <p className="eyebrow">Senior Software Engineer · Lahore, Pakistan</p>
            <h1>
              Raheeb
              <br />
              Aslam<span>.</span>
            </h1>
            <p className="hero-copy">
              I build scalable products where full-stack engineering, real-time systems, and applied AI meet.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                Explore my work <ArrowDown size={18} />
              </a>
              <a className="button ghost" href="/Raheeb-Aslam-Resume.pdf" download>
                <Download size={18} /> Resume
              </a>
            </div>
            <div className="hero-socials" aria-label="Professional profiles">
              <a href="https://linkedin.com/in/raheeb-aslam-b16490213" target="_blank" rel="noreferrer">
                <Link2 size={18} /> Work LinkedIn <ArrowUpRight size={15} />
              </a>
              <a href="https://github.com/raheebaslam9876" target="_blank" rel="noreferrer">
                <Code2 size={18} /> GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="hero-stats" aria-label="Career highlights">
            <div><strong>4+</strong><span>Years building products</span></div>
            <div><strong>15+</strong><span>Projects delivered</span></div>
            <div><strong>AI</strong><span>Integrated systems</span></div>
          </div>
        </section>

        <section className="statement section-pad" data-reveal>
          <p className="section-index">01 / Selected work</p>
          <h2>
            15+ projects engineered
            <span> from idea to production.</span>
          </h2>
        </section>

        <section className="projects section-pad" id="work">
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <article
                className={`project-card ${project.tone}`}
                key={project.title}
                data-reveal
                style={{ "--delay": `${(index % 4) * 70}ms` }}
              >
                <div className="project-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Code2 size={20} />
                </div>
                <div className="project-body">
                  <p>{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tags">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>
                    View project <ArrowUpRight size={17} />
                  </a>
                ) : (
                  <span className="private-label">Private product</span>
                )}
              </article>
            ))}
          </div>
          <button className="button outline show-more" type="button" onClick={() => setShowAll((value) => !value)}>
            {showAll ? "Show selected work" : "View all projects"}
            {showAll ? <ArrowDown className="rotate" size={18} /> : <ArrowDown size={18} />}
          </button>
        </section>

        <section className="experience section-pad" id="experience" data-reveal>
          <div className="section-heading">
            <p className="section-index">02 / Experience</p>
            <h2>Built in teams.<br />Trusted to lead.</h2>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="job" key={job.company}>
                <div className="job-date">{job.dates}</div>
                <div>
                  <p>{job.company} · {job.location}</p>
                  <h3>{job.role}</h3>
                  <p className="job-detail">{job.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="expertise section-pad" id="expertise" data-reveal>
          <div className="section-heading">
            <p className="section-index">03 / Expertise</p>
            <h2>A broad stack.<br />A product mindset.</h2>
          </div>
          <div className="skill-list">
            {skills.map((skill, index) => (
              <article key={skill.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{skill.label}</h3>
                <p>{skill.items}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about section-pad" id="about" data-reveal>
          <div className="about-copy">
            <p className="section-index">04 / About</p>
            <h2>Software that performs in the real world.</h2>
            <p>
              I’m a Lahore-based senior software engineer with 4+ years of experience across web, mobile,
              backend, AI-integrated, and blockchain products. My work spans government-scale fleet systems,
              live IoT operations, commerce tools, safety products, and global consumer platforms.
            </p>
            <p>
              I care about clear architecture, pragmatic delivery, and helping engineering teams raise the
              quality of what they ship.
            </p>
          </div>
          <div className="about-panel">
            <Sparkles size={24} />
            <p>Education</p>
            <h3>BS Software Engineering</h3>
            <p>Punjab University College of Information Technology</p>
            <span>2018 — 2022 · GPA 3.10 / 4.00</span>
          </div>
        </section>

        <section className="contact section-pad" data-reveal>
          <p className="section-index">05 / Contact</p>
          <h2>Have a complex product to build?</h2>
          <a className="contact-email" href="mailto:raheebaslam786@gmail.com">
            raheebaslam786@gmail.com <ArrowUpRight />
          </a>
          <div className="contact-meta">
            <a href="tel:+923061107728"><Phone size={17} /> +92 306 1107728</a>
            <span><MapPin size={17} /> Lahore, Pakistan</span>
            <a href="https://linkedin.com/in/raheeb-aslam-b16490213" target="_blank" rel="noreferrer">
              <Link2 size={17} /> Work LinkedIn
            </a>
            <a href="https://github.com/raheebaslam9876" target="_blank" rel="noreferrer">
              <Code2 size={17} /> GitHub
            </a>
            <a href="mailto:raheebaslam786@gmail.com"><Mail size={17} /> Email</a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top">RA<span>.</span></a>
        <p>Designed and built for Raheeb Aslam.</p>
        <div>
          <a href="https://linkedin.com/in/raheeb-aslam-b16490213" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Link2 />
          </a>
          <a href="https://github.com/raheebaslam9876" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Code2 />
          </a>
          <a href="mailto:raheebaslam786@gmail.com" aria-label="Email"><Mail /></a>
        </div>
      </footer>
    </>
  );
}

export default App;
