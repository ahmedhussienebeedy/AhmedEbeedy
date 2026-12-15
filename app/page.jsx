import Image from "next/image";
import PortfolioSlider from "./PortfolioSlider";
import portrait from "../src/assets/images/cvImage.jpg";
import ecommerceProject from "../src/assets/images/2ecomm.jpg";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const navigation = [
  ["Services", "#services"],
  ["Selected work", "#work"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

const projects = [
  {
    name: "Dev Hub",
    type: "Front-end development · Freelance platform",
    description:
      "An AI-powered freelance platform that helps clients find developers, designers, marketers, and media experts for their projects.",
    image: `${basePath}/devhub-screenshot.png`,
    alt: "Dev Hub AI-powered freelance platform homepage",
    href: "https://dev-hub-frontend-one.vercel.app/",
    number: "01",
  },
  {
    name: "Brands Mom",
    type: "Front-end development · Next.js",
    description:
      "A responsive, Arabic-first storefront I built for mothers and children, with product discovery, category filters, and a shopping cart.",
    tools: ["Next.js", "React", "JavaScript"],
    preview: "brands-mom",
    href: "https://brands-mom.vercel.app/",
    number: "02",
  },
  {
    name: "E-commerce Store",
    type: "Front-end development",
    description:
      "A responsive shopping experience with product browsing, cart interactions, and API-connected data.",
    image: ecommerceProject,
    alt: "E-commerce store interface",
    href: "https://ahmedebeedy.wasmer.app/",
    number: "03",
  },
];

const services = [
  {
    number: "01",
    title: "Front-end development",
    description:
      "Responsive websites and interfaces built with React, clean component structure, and a focus on usability.",
    tags: ["React", "JavaScript", "Responsive UI"],
  },
  {
    number: "02",
    title: "AI-powered experiences",
    description:
      "Useful AI features and integrations that make digital products feel more helpful and intuitive.",
    tags: ["AI workflows", "Chat interfaces", "Integrations"],
  },
  {
    number: "03",
    title: "Graphic design",
    description:
      "Visual assets and graphics that give a brand or digital project a consistent, considered look.",
    tags: ["Visual assets", "Social graphics", "Brand support"],
  },
  {
    number: "04",
    title: "Video editing",
    description:
      "Edited video content with clear pacing, polished cuts, and visuals shaped for the intended platform.",
    tags: ["Short-form video", "Editing", "Motion basics"],
  },
];

const creativeDepartments = [
  {
    title: "Video editing",
    description: "Selected edits and video projects.",
    variant: "video-slider",
    slides: [
      {
        label: "Video 01",
        href: "https://drive.google.com/file/d/1d4escHuBgbYyMTcFnhgFpXdiXAel18l4/view?usp=drive_link",
        embedUrl:
          "https://drive.google.com/file/d/1d4escHuBgbYyMTcFnhgFpXdiXAel18l4/preview",
      },
      {
        label: "Video 02",
        href: "https://drive.google.com/file/d/1ViQGjBijQXV8fGOwI1TkNG47Dg5vK7Uu/view?usp=drive_link",
        embedUrl:
          "https://drive.google.com/file/d/1ViQGjBijQXV8fGOwI1TkNG47Dg5vK7Uu/preview",
      },
      {
        label: "Video 03",
        href: "https://drive.google.com/file/d/1nCCxgF0IHGdDDiOrEeLR2foDMwhFQBsM/view?usp=drive_link",
        embedUrl:
          "https://drive.google.com/file/d/1nCCxgF0IHGdDDiOrEeLR2foDMwhFQBsM/preview",
      },
      {
        label: "Video 04",
        href: "https://drive.google.com/file/d/1oPQQc2Kbygi1ID0dYTzue_p7LuWem68H/view?usp=drive_link",
        embedUrl:
          "https://drive.google.com/file/d/1oPQQc2Kbygi1ID0dYTzue_p7LuWem68H/preview",
      },
    ],
  },
  {
    title: "Graphic design",
    description: "Aesthetic social media posts and medical-center designs.",
    variant: "design-slider",
    slides: [
      {
        label: "Aesthetic medical social media post",
        href: "https://www.behance.net/gallery/252652511/Aesthetic-medical-social-media-post",
        embedUrl: "https://www.behance.net/embed/project/252652511?ilo0=1",
        openLabel: "View on Behance",
      },
      {
        label: "Aesthetic post",
        href: "https://www.behance.net/gallery/250407471/Aesthetic-post",
        embedUrl: "https://www.behance.net/embed/project/250407471?ilo0=1",
        openLabel: "View on Behance",
      },
      {
        label: "Book now — aesthetic medical center",
        href: "https://www.behance.net/gallery/250655495/Book-now-aesthetic-medical-center",
        embedUrl: "https://www.behance.net/embed/project/250655495?ilo0=1",
        openLabel: "View on Behance",
      },
    ],
  },
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function BrandsMomPreview() {
  return (
    <div className="project-image-wrap brands-mom-preview" lang="ar" dir="rtl">
      <div className="brands-mom-promo">
        <span>توصيل مجاني للطلبات فوق ١٥٠٠ جنيه</span>
        <span aria-hidden="true">✳</span>
        <span>اختاري إطلالة ليكي وللصغيرين</span>
      </div>
      <div className="brands-mom-nav">
        <Image
          src={`${basePath}/brands-mom-logo.jpg`}
          alt="شعار أم البراندات Brands Mom"
          width={52}
          height={50}
        />
        <span className="brands-mom-cart">السلة <i>0</i></span>
      </div>
      <div className="brands-mom-hero">
        <div className="brands-mom-copy">
          <span>تفاصيل صغيرة، حكايات كبيرة</span>
          <strong>حلوة إنتِ، <em>وأحلى سوا.</em></strong>
          <small>اختاري قطع بتحبيها، واكتشفي إطلالات لطيفة ليكي ولأصغر حد في حياتك.</small>
          <span className="brands-mom-button">اكتشفي المجموعة <i>←</i></span>
        </div>
        <div className="brands-mom-photo">
          <Image
            src={`${basePath}/brands-mom-cover.jpg`}
            alt="إطلالة من متجر أم البراندات"
            width={1200}
            height={798}
          />
        </div>
      </div>
      <span className="project-open"><ArrowIcon /></span>
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ahmed Ebeedy, home">
          AE<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="availability">
            <span className="availability-dot" /> Open to opportunities
          </p>
          <p className="eyebrow">Front-end developer · Creative technologist</p>
          <h1>
            I build digital
            <br />
            things with <span>purpose.</span>
          </h1>
          <p className="hero-description">
            I&apos;m Ahmed — a front-end developer creating thoughtful web
            experiences, exploring AI, and bringing ideas to life through
            design and video.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowIcon />
            </a>
            <a className="text-link" href={`${basePath}/Ahmed-Ebeedy-CV.pdf.pdf`} download>
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-meta">
            <span>Based in Egypt</span>
            <span className="meta-divider" />
            <span>Available for freelance</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <Image
              className="portrait-image"
              src={portrait}
              alt="Ahmed Ebeedy"
              sizes="(max-width: 760px) 78vw, 390px"
            />
            <div className="portrait-caption">
              <span className="caption-mark">AE</span>
              <span>
                <strong>Ahmed Ebeedy</strong>
                <small>Developer &amp; creative</small>
              </span>
              <span className="caption-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </div>
          <div className="floating-note">
            <span className="note-icon" aria-hidden="true">
              ✳
            </span>
            <span>Code meets creativity</span>
          </div>
          <span className="hero-orbit orbit-one" />
          <span className="hero-orbit orbit-two" />
        </div>
      </section>

      <div className="marquee" aria-label="Services">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span className="marquee-group" key={index}>
              <span>Front-end development</span><i>✳</i>
              <span>AI-powered experiences</span><i>✳</i>
              <span>Graphic design</span><i>✳</i>
              <span>Video editing</span><i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="services section-wrap" id="services">
        <SectionHeading
          eyebrow="What I can help with"
          title="A mix of skills. One thoughtful approach."
          description="Pick a service to explore the kind of work I can bring to your next project."
        />
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-topline">
                <span className="service-number">{service.number}</span>
                <ArrowIcon />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tag-list">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a className="card-link" href="#work">
                See related work <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="work section-wrap" id="work">
        <SectionHeading
          eyebrow="Selected work"
          title="A few things I&apos;ve been building."
          description="Live web projects alongside selected video edits and a space for upcoming graphic design work."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <a
              className="project-card"
              href={project.href}
              key={project.number}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={project.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {project.preview === "brands-mom" ? (
                <BrandsMomPreview />
              ) : (
                <div className="project-image-wrap">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    className="project-image"
                    width={1200}
                    height={798}
                    sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                  <span className="project-open"><ArrowIcon /></span>
                </div>
              )}
              <div className="project-info">
                <div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                </div>
                <span className="project-number">{project.number}</span>
              </div>
              <p className="project-description">{project.description}</p>
              {project.tools && (
                <div className="project-tools" aria-label="Tools used">
                  {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              )}
            </a>
          ))}
        </div>
        <div className="creative-departments">
          {creativeDepartments.map((department) => (
            <PortfolioSlider {...department} key={department.title} />
          ))}
        </div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="about-intro">
          <p className="eyebrow">A little about me</p>
          <h2>
            Curious by nature.
            <br />
            <span>Always creating.</span>
          </h2>
          <p className="about-copy">
            I&apos;m a front-end developer who enjoys turning ideas into
            accessible, responsive interfaces. I also work with AI tools and
            bring a growing creative practice in graphic design and video
            editing to every project.
          </p>
          <a className="text-link" href="#contact">
            Let&apos;s make something <ArrowIcon />
          </a>
        </div>
        <div className="about-details">
          <div className="detail-block">
            <p className="detail-label">Learning &amp; training</p>
            <article className="education-item">
              <span className="education-icon">01</span>
              <div>
                <h3>Front-End Development</h3>
                <p>Route Academy · Course</p>
              </div>
              <span className="education-arrow" aria-hidden="true">↗</span>
            </article>
            <article className="education-item">
              <span className="education-icon">02</span>
              <div>
                <h3>Video Editing &amp; Graphic Design</h3>
                <p>Grand Notion · Course</p>
              </div>
              <span className="education-arrow" aria-hidden="true">↗</span>
            </article>
          </div>
          <div className="detail-block toolkit-block">
            <p className="detail-label">My toolkit</p>
            <div className="toolkit">
              {["HTML & CSS", "JavaScript", "React", "Tailwind CSS", "Git & GitHub", "AI tools"].map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="contact-card">
          <div>
            <p className="eyebrow">Have a project in mind?</p>
            <h2>Let&apos;s make it<br /><span>happen.</span></h2>
            <p className="contact-copy">
              Tell me what you&apos;re working on. I&apos;d love to hear about it.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="button button-light"
              href="mailto:ahmedhusseinebedy@gmail.com?subject=Let%27s%20work%20together"
            >
              Email me <ArrowIcon />
            </a>
            <a
              className="contact-secondary"
              href="https://wa.me/201040550125?text=Hello%20Ahmed%2C%20I%20checked%20your%20portfolio."
              target="_blank"
              rel="noreferrer"
            >
              Or message me on WhatsApp <ArrowIcon />
            </a>
          </div>
          <span className="contact-decoration" aria-hidden="true">AE.</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#home" aria-label="Back to top">
          AE<span>.</span>
        </a>
        <p>Designed and built with care by Ahmed Ebeedy.</p>
        <div className="footer-links">
          <a href="https://github.com/ahmedhussienebeedy" target="_blank" rel="noreferrer">GitHub</a>
          <a href="#home">Back to top ↑</a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Ahmed Ebeedy</span>
      </footer>
    </main>
  );
}
