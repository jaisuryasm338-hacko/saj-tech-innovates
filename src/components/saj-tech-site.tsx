import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  ChevronRight,
  Code2,
  Cpu,
  Eye,
  HeartHandshake,
  Layers3,
  Megaphone,
  Menu,
  Rocket,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wallet,
  Workflow,
  X,
} from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactEmail = "hello@sajtech.com";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(255, "Email must be 255 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (at least 10 characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

type ContactField = "name" | "email" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Projects", to: "/projects" },
  { label: "Process", to: "/process" },
] as const;

export function getPageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function SajTechLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner page-container">
        <Link to="/" className="brand-lockup" aria-label="SAJ TECH home">
          <span className="brand-mark" aria-hidden="true">
            <Cpu />
          </span>
          <span className="brand-name">
            <strong>SAJ</strong>
            <span>TECH</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="nav-link"
              activeProps={{ className: "nav-link nav-link-active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Button asChild size="sm" className="button-primary header-contact">
            <Link to="/contact">
              Let’s talk <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav page-container" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="mobile-nav-link"
              activeProps={{ className: "mobile-nav-link nav-link-active" }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}<ChevronRight aria-hidden="true" />
            </Link>
          ))}
          <Button asChild className="button-primary mobile-contact-link">
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Contact SAJ TECH <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-main">
        <div className="footer-brand-block">
          <Link to="/" className="brand-lockup" aria-label="SAJ TECH home">
            <span className="brand-mark" aria-hidden="true"><Cpu /></span>
            <span className="brand-name"><strong>SAJ</strong><span>TECH</span></span>
          </Link>
          <p>Innovating today. Engineering tomorrow.</p>
        </div>
        <div className="footer-links">
          {navItems.slice(1).map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="page-container footer-bottom">
        <span>© {new Date().getFullYear()} SAJ TECH</span>
        <span>Built for what’s next.</span>
      </div>
    </footer>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function SectionIntro({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-intro">
      <Eyebrow>{kicker}</Eyebrow>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function PageIntro({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro page-container">
      <Eyebrow>{kicker}</Eyebrow>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function ArrowLink({ to, children }: { to: "/about" | "/services" | "/products" | "/projects" | "/process" | "/contact"; children: ReactNode }) {
  return (
    <Link to={to} className="text-link">
      {children}<ArrowUpRight aria-hidden="true" />
    </Link>
  );
}

export function HomePage() {
  return (
    <>
      <section className="home-hero page-container">
        <div className="hero-copy fade-up">
          <Eyebrow>Technology for a world in motion</Eyebrow>
          <h1>SAJ TECH<span className="hero-period">.</span></h1>
          <p className="hero-tagline">Innovating today.<br /><span>Engineering tomorrow.</span></p>
          <p className="hero-description">
            We turn ambitious ideas into thoughtful software, intelligent automation, and digital products built to make a difference.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg" className="button-primary">
              <Link to="/services">Explore our services <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="button-outline">
              <Link to="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="hero-note"><span className="pulse-dot" /> Ideas to impact, engineered with intent</div>
        </div>
        <figure className="home-visual fade-up">
          <img src="/images/saj-tech-team.png" alt="The SAJ TECH team planning a retail analytics product together" />
          <figcaption className="visual-caption">
            <span className="visual-caption-mark"><Sparkles aria-hidden="true" /></span>
            <span><strong>Built around people</strong><small>Designed for real-world impact</small></span>
            <ArrowUpRight aria-hidden="true" />
          </figcaption>
          <span className="visual-index" aria-hidden="true">01 / 04</span>
        </figure>
      </section>

      <section className="focus-band">
        <div className="page-container focus-band-inner">
          <p>One team. Four ways to move forward.</p>
          <div className="focus-list">
            <span>AI & automation</span><span>Custom software</span><span>Digital products</span><span>Purpose-led projects</span>
          </div>
        </div>
      </section>

      <section className="section-block page-container">
        <SectionIntro
          kicker="What we do"
          title="Technology with a job to do."
          description="From a sharper operation to a brand-new product, we build practical digital tools around the people who use them."
        />
        <div className="service-preview-grid">
          <article className="service-preview-card">
            <span className="card-icon"><Bot aria-hidden="true" /></span>
            <p className="card-index">01 / INTELLIGENCE</p>
            <h3>AI & automation</h3>
            <p>Make complex work feel simpler with intelligent tools and well-designed workflows.</p>
            <ArrowLink to="/services">Explore services</ArrowLink>
          </article>
          <article className="service-preview-card">
            <span className="card-icon"><Code2 aria-hidden="true" /></span>
            <p className="card-index">02 / ENGINEERING</p>
            <h3>Web & software</h3>
            <p>Thoughtful websites and software, engineered to support real business goals.</p>
            <ArrowLink to="/services">Explore services</ArrowLink>
          </article>
          <article className="service-preview-card">
            <span className="card-icon"><Layers3 aria-hidden="true" /></span>
            <p className="card-index">03 / PRODUCTS</p>
            <h3>Ideas into products</h3>
            <p>Purposeful products that make useful technology easier to access and use.</p>
            <ArrowLink to="/products">Discover products</ArrowLink>
          </article>
        </div>
      </section>

      <section className="home-project-band">
        <div className="page-container home-project-inner">
          <div>
            <Eyebrow>Made to matter</Eyebrow>
            <h2>Engineering that meets the moment.</h2>
            <p>Explore initiatives across community support, entrepreneurship, and nonprofit awareness.</p>
          </div>
          <Button asChild variant="outline" className="button-outline">
            <Link to="/projects">See our projects <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <section className="closing-cta page-container">
        <div>
          <Eyebrow>Your next chapter</Eyebrow>
          <h2>Have an idea worth building?</h2>
        </div>
        <Button asChild size="lg" className="button-primary">
          <Link to="/contact">Let’s make it real <ArrowUpRight aria-hidden="true" /></Link>
        </Button>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About SAJ TECH"
        title="Good technology starts with a good question."
        description="We bring clear thinking and careful engineering to the ideas that can make everyday work and life better."
      />
      <section className="about-story page-container">
        <div className="about-photo-wrap">
          <img src="/images/saj-tech-team.png" alt="A product team sharing ideas around a digital retail dashboard" />
          <span className="photo-index">SAJ TECH / PEOPLE FIRST</span>
        </div>
        <div className="about-story-copy">
          <Eyebrow>Why we build</Eyebrow>
          <h2>Make the useful feel possible.</h2>
          <p>SAJ TECH is a technology company focused on practical innovation. We connect emerging technology with real needs, then shape it into clear, reliable digital experiences.</p>
          <p>Our work spans AI and automation, custom web and software development, and products designed to serve businesses and communities.</p>
          <ArrowLink to="/contact">Build with us</ArrowLink>
        </div>
      </section>
      <section className="values-section">
        <div className="page-container">
          <SectionIntro kicker="What guides us" title="Good work, grounded in purpose." description="A few principles keep every decision pointed in the right direction." />
          <div className="values-grid">
            <article className="value-item"><span className="value-number">01</span><h3>Start with people</h3><p>Understand the people behind the problem before choosing the technology.</p></article>
            <article className="value-item"><span className="value-number">02</span><h3>Make it clear</h3><p>Simple, thoughtful experiences help good ideas earn trust and get used.</p></article>
            <article className="value-item"><span className="value-number">03</span><h3>Build with care</h3><p>Strong foundations and steady collaboration make products ready to grow.</p></article>
          </div>
        </div>
      </section>
      <section className="closing-cta page-container">
        <div><Eyebrow>Work with us</Eyebrow><h2>Let’s find the right next step.</h2></div>
        <Button asChild className="button-primary"><Link to="/contact">Get in touch <ArrowUpRight aria-hidden="true" /></Link></Button>
      </section>
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="Services"
        title="The right technology, made useful."
        description="Bring a challenge, an early idea, or a product that’s ready for its next version. We’ll shape a practical path forward."
      />
      <section className="services-section page-container">
        <article className="service-detail service-detail-featured">
          <div className="service-detail-icon"><Bot aria-hidden="true" /></div>
          <div className="service-detail-copy">
            <p className="card-index">01 / INTELLIGENCE</p>
            <h2>AI & automation</h2>
            <p>Reduce repetitive work and make information easier to act on with carefully applied AI and connected workflows.</p>
            <div className="service-points">
              <span><Check aria-hidden="true" /> Workflow automation</span>
              <span><Check aria-hidden="true" /> AI-enabled product features</span>
              <span><Check aria-hidden="true" /> Intelligent data experiences</span>
              <span><Check aria-hidden="true" /> Process discovery and integration</span>
            </div>
          </div>
          <div className="service-detail-aside"><span>MAKE WORK<br />FLOW BETTER</span><Workflow aria-hidden="true" /></div>
        </article>
        <article className="service-detail">
          <div className="service-detail-icon"><Code2 aria-hidden="true" /></div>
          <div className="service-detail-copy">
            <p className="card-index">02 / ENGINEERING</p>
            <h2>Web & software development</h2>
            <p>Build a polished digital presence or a custom application with a clear purpose, dependable foundations, and room to evolve.</p>
            <div className="service-points">
              <span><Check aria-hidden="true" /> Responsive websites</span>
              <span><Check aria-hidden="true" /> Custom web applications</span>
              <span><Check aria-hidden="true" /> Product design and development</span>
              <span><Check aria-hidden="true" /> Modernization and iteration</span>
            </div>
          </div>
          <div className="service-detail-aside"><span>DESIGNED TO<br />MOVE FORWARD</span><Braces aria-hidden="true" /></div>
        </article>
      </section>
      <section className="service-approach-band">
        <div className="page-container service-approach-inner">
          <div><Eyebrow>From first thought to first release</Eyebrow><h2>Start with the problem.<br />Shape the right solution.</h2></div>
          <p>We work with you to clarify what matters, choose a sensible approach, and create technology that fits the way people actually work.</p>
          <Button asChild className="button-primary"><Link to="/contact">Talk through an idea <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
}

const products = [
  {
    name: "Smart Retail Billing",
    category: "RETAIL TECHNOLOGY",
    description: "A streamlined retail billing experience for managing catalogues, checking out customers, and keeping daily sales in view.",
    icon: ShoppingBag,
    accent: "retail",
    features: ["Fast checkout", "Product and sales overview", "Retail-ready workflows"],
  },
  {
    name: "SpendWise",
    category: "FINANCIAL WELLNESS",
    description: "A clear, approachable way to follow spending, understand everyday expenses, and build more intentional money habits.",
    icon: Wallet,
    accent: "spend",
    features: ["Expense tracking", "Budget visibility", "Spending insights"],
  },
  {
    name: "VisionAid",
    category: "ACCESSIBILITY",
    description: "A vision-first assistant designed to help make everyday visual information more accessible and easier to understand.",
    icon: Eye,
    accent: "vision",
    features: ["Accessible experiences", "Visual information support", "People-first design"],
  },
];

export function ProductsPage() {
  return (
    <>
      <PageIntro
        kicker="Products"
        title="Purposeful products. Practical impact."
        description="Our product work explores how carefully designed technology can improve everyday experiences across retail, personal finance, and accessibility."
      />
      <section className="product-grid page-container">
        {products.map((product, index) => {
          const Icon = product.icon;
          return (
            <article className={`product-card product-card-${product.accent}`} key={product.name}>
              <div className="product-card-top"><span className="card-index">0{index + 1} / {product.category}</span><Icon aria-hidden="true" /></div>
              <div className="product-card-body">
                <h2>{product.name}</h2>
                <p>{product.description}</p>
              </div>
              <ul className="product-feature-list">
                {product.features.map((feature) => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}
              </ul>
              <div className="product-card-footer"><span>SAJ TECH product</span><ArrowUpRight aria-hidden="true" /></div>
            </article>
          );
        })}
      </section>
      <section className="product-note page-container">
        <span className="note-icon"><Sparkles aria-hidden="true" /></span>
        <p>Have a product idea of your own? We can help you take it from an early sketch to a thoughtful digital experience.</p>
        <Button asChild variant="outline" className="button-outline"><Link to="/contact">Build a product with us <ArrowRight aria-hidden="true" /></Link></Button>
      </section>
    </>
  );
}

const projects = [
  {
    name: "HelpLink",
    label: "COMMUNITY SUPPORT",
    description: "A connection-focused platform to make it easier for people to discover support and for organizations to reach the communities they serve.",
    icon: HeartHandshake,
    number: "01",
  },
  {
    name: "StartupForge AI",
    label: "ENTREPRENEURSHIP",
    description: "An AI-enabled venture-building experience designed to help founders turn early ideas into clearer plans and practical next steps.",
    icon: Rocket,
    number: "02",
  },
  {
    name: "NGO Awareness",
    label: "SOCIAL IMPACT",
    description: "Digital storytelling and outreach experiences that help nonprofit organizations bring their causes and community work into focus.",
    icon: Megaphone,
    number: "03",
  },
];

export function ProjectsPage() {
  return (
    <>
      <PageIntro
        kicker="Projects"
        title="Technology in service of a bigger idea."
        description="A selection of initiatives shaped around connection, opportunity, and more visible community impact."
      />
      <section className="project-grid page-container">
        {projects.map((project) => {
          const Icon = project.icon;
          return (
            <article className="project-card" key={project.name}>
              <div className="project-card-top"><span className="project-number">{project.number}</span><Icon aria-hidden="true" /></div>
              <p className="card-index">{project.label}</p>
              <h2>{project.name}</h2>
              <p className="project-description">{project.description}</p>
              <div className="project-card-bottom"><span>Purpose-led digital work</span><span className="project-arrow"><ArrowUpRight aria-hidden="true" /></span></div>
            </article>
          );
        })}
      </section>
      <section className="project-callout page-container">
        <div className="callout-symbol"><Sparkles aria-hidden="true" /></div>
        <div><Eyebrow>Have a meaningful challenge?</Eyebrow><h2>Let’s put technology to work for it.</h2></div>
        <Button asChild className="button-primary"><Link to="/contact">Start a conversation <ArrowRight aria-hidden="true" /></Link></Button>
      </section>
    </>
  );
}

const processSteps = [
  { number: "01", title: "Listen & define", description: "We learn what you want to change, who it affects, and how success should feel.", icon: Sparkles },
  { number: "02", title: "Plan & shape", description: "We map the experience, agree on the essentials, and make the next steps tangible.", icon: Braces },
  { number: "03", title: "Build & refine", description: "We develop in focused cycles, sharing progress and improving with your feedback.", icon: Code2 },
  { number: "04", title: "Launch & grow", description: "We prepare for release, learn from real use, and support what comes next.", icon: ShieldCheck },
];

export function ProcessPage() {
  return (
    <>
      <PageIntro
        kicker="Technology & process"
        title="Clear steps. Careful engineering."
        description="A collaborative process keeps the goal visible, the work understandable, and the technology connected to real needs."
      />
      <section className="process-section page-container">
        <SectionIntro kicker="How we work" title="Make progress you can see." description="We bring structure without slowing down the creative work." />
        <div className="process-grid">
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.number} className="process-step">
                <div className="process-step-head"><span>{step.number}</span><Icon aria-hidden="true" /></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="technology-section">
        <div className="page-container technology-inner">
          <div className="technology-copy">
            <Eyebrow>Our toolkit</Eyebrow>
            <h2>Modern tools.<br />Thoughtful choices.</h2>
            <p>We choose technologies that make it easier to create responsive experiences, work with clarity, and build a strong foundation for what comes next.</p>
          </div>
          <div className="technology-stack">
            <div className="technology-row"><span className="tech-index">01</span><span className="tech-name">React</span><span className="tech-role">Interactive experiences</span><ArrowUpRight aria-hidden="true" /></div>
            <div className="technology-row"><span className="tech-index">02</span><span className="tech-name">TypeScript</span><span className="tech-role">Reliable application code</span><ArrowUpRight aria-hidden="true" /></div>
            <div className="technology-row"><span className="tech-index">03</span><span className="tech-name">Tailwind CSS</span><span className="tech-role">Responsive interface design</span><ArrowUpRight aria-hidden="true" /></div>
            <div className="technology-row"><span className="tech-index">04</span><span className="tech-name">AI & APIs</span><span className="tech-role">Connected product capabilities</span><ArrowUpRight aria-hidden="true" /></div>
          </div>
        </div>
      </section>
      <section className="process-principles page-container">
        <span><ShieldCheck aria-hidden="true" /> Accessible by design</span>
        <span><Workflow aria-hidden="true" /> Built for real workflows</span>
        <span><Sparkles aria-hidden="true" /> Ready to evolve</span>
      </section>
    </>
  );
}

export function ContactPage() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState("");

  function clearFieldError(field: ContactField) {
    setErrors((previous) => {
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    const formData = new FormData(event.currentTarget);
    const result = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    });

    if (!result.success) {
      const nextErrors: ContactErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if ((field === "name" || field === "email" || field === "message") && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const subject = `Website enquiry from ${result.data.name}`;
    const body = `Name: ${result.data.name}\nEmail: ${result.data.email}\n\n${result.data.message}`;
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app is ready with the message addressed to ${contactEmail}. Send it there to reach SAJ TECH.`);
    window.location.href = mailto;
  }

  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Let’s build something that matters."
        description="Tell us what you’re thinking about. A first conversation is a good place to find the right next step."
      />
      <section className="contact-section page-container">
        <div className="contact-copy">
          <Eyebrow>Start a conversation</Eyebrow>
          <h2>Big idea or small first step?</h2>
          <p>Share a little about what you need, and we’ll take it from there.</p>
          <a className="contact-email" href={`mailto:${contactEmail}`}><span><Send aria-hidden="true" /></span><span><small>Email us</small><strong>{contactEmail}</strong></span><ArrowUpRight aria-hidden="true" /></a>
          <div className="contact-assurance"><ShieldCheck aria-hidden="true" /><span>Your details are used only to respond to your enquiry.</span></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading"><div><Eyebrow>Say hello</Eyebrow><h2>Tell us about it.</h2></div><span className="form-icon"><Send aria-hidden="true" /></span></div>
          <div className="form-field">
            <Label htmlFor="contact-name" className="form-label">Your name</Label>
            <Input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} placeholder="Name" className="site-input" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} onChange={() => clearFieldError("name")} />
            {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
          </div>
          <div className="form-field">
            <Label htmlFor="contact-email" className="form-label">Email address</Label>
            <Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={255} placeholder="you@example.com" className="site-input" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} onChange={() => clearFieldError("email")} />
            {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
          </div>
          <div className="form-field">
            <Label htmlFor="contact-message" className="form-label">What are you looking to build?</Label>
            <Textarea id="contact-message" name="message" rows={5} maxLength={2000} placeholder="A little about your idea, challenge, or project…" className="site-input site-textarea" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} onChange={() => clearFieldError("message")} />
            {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
          </div>
          <Button type="submit" size="lg" className="button-primary form-submit">Prepare email <ArrowRight aria-hidden="true" /></Button>
          <p className="form-note">Your email app will open with your message ready to send.</p>
          {status && <p className="form-status" role="status">{status}</p>}
        </form>
      </section>
    </>
  );
}