import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LinkIcon from "@mui/icons-material/Link";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import CloseIcon from "@mui/icons-material/Close";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import agrisync from "../assest/images/Agrisync.png";
import insolify from "../assest/images/insolify.jpg";
import jambito from "../assest/images/jambito.png";
import settleAfrica from "../assest/images/settleafrica.png";
import takenote from "../assest/images/takenote.png";
import venpay from "../assest/images/venpay.png";
import { CV_FILENAME, CV_HREF, NAV_LINKS } from "./navLinks";

const PROJECTS = [
  {
    name: "Venpay",
    subtitle: "Fintech Payment Application",
    problem:
      "Businesses and individuals need reliable ways to manage financial transactions and cross-border payments.",
    solution:
      "Developed a modern fintech application with transaction management, API integrations, and secure authentication.",
    contributions: [
      "Developed the frontend architecture.",
      "Integrated backend APIs.",
      "Implemented transaction workflows.",
      "Improved application performance and error handling.",
    ],
    image: venpay,
    video: "https://www.loom.com/share/068bc8dcfc22470cbedb22c36af065fa",
    tags: ["React", "Next.js", "TypeScript", "TanStack Query", "GraphQL"],
    link: "https://venpay.ai/",
  },
  {
    name: "TakeNote",
    subtitle: "Cloud Notetaking Application",
    problem:
      "Users need a fast, dependable way to capture, organize, and access notes in real time across devices.",
    solution:
      "Built a modern full-stack notetaking application with real-time sync and cloud database persistence.",
    contributions: [
      "Built the interactive frontend with React and Next.js.",
      "Developed Node.js APIs for note management and sync.",
      "Structured PostgreSQL storage for reliable data persistence.",
      "Improved responsiveness and editing workflows.",
    ],
    image: takenote,
    video: "https://www.loom.com/share/ea7378d6ff044830b5808d60cb223fb0",
    tags: ["React", "Next.js", "Node.js", "PostgreSQL"],
    link: "https://takenote-phi.vercel.app/",
  },
  {
    name: "Agrisync",
    subtitle: "Agricultural Marketplace Platform",
    problem:
      "Farmers, buyers, and logistics drivers need a centralized platform to coordinate produce listings and deliveries.",
    solution:
      "Developed a connected agricultural web platform streamlining interactions between farmers, buyers, and drivers.",
    contributions: [
      "Developed the Next.js frontend architecture.",
      "Implemented type-safe workflows with TypeScript.",
      "Built responsive marketplace interfaces using Tailwind CSS.",
      "Connected multi-role ordering and delivery flows.",
    ],
    image: agrisync,
    video: "https://www.loom.com/share/dee59c1c6c4f44a9974f601828043a0d",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://agri-sync-alpha.vercel.app/",
  },
  {
    name: "Jambito",
    subtitle: "CBT Exam Preparation Platform",
    problem:
      "Students preparing for computer-based exams need realistic timed multi-subject practice with structured navigation.",
    solution:
      "Building an ongoing CBT exam-prep platform (not deployed yet) with subject tabs, countdown timing, and local persistence.",
    contributions: [
      "Built the interactive Next.js exam and question navigator UI.",
      "Styled responsive exam screens with Tailwind CSS.",
      "Developed the Express and Node.js backend service.",
      "Implemented local SQLite persistence using node:sqlite.",
    ],
    image: jambito,
    status: "Ongoing",
    video: "https://www.loom.com/share/1206be0988624e4089899e9835cfdeb4",
    tags: ["Next.js", "Tailwind CSS", "Express", "Node.js", "node:sqlite"],
  },
  {
    name: "Settle Africa",
    subtitle: "Cross-Border FX & Settlement Dashboard",
    problem:
      "Users sending funds across African corridors need clear visibility into live FX rates, transfer volume, and transaction status.",
    solution:
      "Built a cross-border payments and FX settlement dashboard with live African currency rates and transfer tracking.",
    contributions: [
      "Designed and built the main settlement overview dashboard.",
      "Implemented live African FX rate and conversion views.",
      "Created transfer tracking and transaction status cards.",
      "Structured intuitive navigation across payment workflows.",
    ],
    image: settleAfrica,
    tags: [],
  },
  {
    name: "Insolify",
    subtitle: "Financial Infrastructure Landing Page",
    problem:
      "Financial institutions and digital businesses need a clear, credible presentation of banking, AI, payments, and cloud products.",
    solution:
      "Developed a modern landing page showcasing Insolify's financial infrastructure, product suite, and onboarding entry points.",
    contributions: [
      "Built the responsive landing page and hero section.",
      "Implemented product navigation and call-to-action flows.",
      "Polished dark-theme visual hierarchy and typography.",
      "Optimized layout responsiveness across screen sizes.",
    ],
    image: insolify,
    tags: [],
    link: "https://insolify.com/",
  },
];

function getVideoSource(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("loom.com")) {
      const shareId = parsed.pathname.split("/share/")[1]?.split("/")[0];
      if (shareId) {
        return { type: "iframe", src: `https://www.loom.com/embed/${shareId}?autoplay=1` };
      }
      if (parsed.pathname.includes("/embed/")) {
        return { type: "iframe", src: url };
      }
    }
  } catch {
    // Local or relative video asset path
  }
  return { type: "video", src: url };
}

const EXPERIENCE = [
  {
    years: "August 2026 - Present(Contract)",
    role: "Software Engineer",
    company: "Insolify",
    summary:
      "Building and maintaining scalable financial software systems, developing frontend and backend features, integrating APIs, and improving the infrastructure powering banking operations.",
  },

  {
    years: "Oct 2025 – Jun 2026",
    role: "Software Engineer",
    company: "VegaIT",
    summary:
      "Developed and modernized enterprise applications, building scalable frontend solutions, integrating REST APIs, and contributing to application architecture and Angular-based micro frontend migration.",
  },
  {
    years: "Sep 2023 – Oct 2025",
    role: "Frontend Developer",
    company: "Vehanceit",
    summary:
      "Built Payloow and Karrypay with React and React Native for customer financial workflows.",
  },
  {
    years: "2023",
    role: "Frontend Engineer Intern",
    company: "Microsoft · Latvia",
    summary:
      "Worked on Microsoft 365 tools and modern web technologies for internal product features.",
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shakiru-abdulshakur-dauda-200223343", Icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/devshakur", Icon: GitHubIcon },
  { label: "X", href: "https://x.com/DaudaAbdul62370", Icon: XIcon },
  { label: "Email", href: "mailto:devshakur23@gmail.com", Icon: EmailOutlinedIcon },
];

function SectionLink({ href, children }) {
  const className = "inline-flex items-center gap-1 text-sm text-white/55 no-underline transition hover:text-white";
  if (href.startsWith("/#") || href.startsWith("#")) {
    return (
      <Link to={href.startsWith("#") ? `/${href}` : href} className={className}>
        {children}
        <ArrowForwardIcon sx={{ fontSize: 16 }} />
      </Link>
    );
  }
  const isFile = href.endsWith(".pdf");
  return (
    <a
      href={href}
      className={className}
      download={isFile ? CV_FILENAME : undefined}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
      <ArrowForwardIcon sx={{ fontSize: 16 }} />
    </a>
  );
}

function PageSections() {
  const [activeVideoProject, setActiveVideoProject] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const projectsRowRef = useRef(null);

  const updateScrollButtons = () => {
    const el = projectsRowRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  const scrollProjects = (direction) => {
    const el = projectsRowRef.current;
    if (!el) return;
    const firstCard = el.querySelector("li");
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  useEffect(() => {
    if (!activeVideoProject) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveVideoProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideoProject]);

  const activeVideo = getVideoSource(activeVideoProject?.video);

  return (
    <>
      <section id="projects" className="scroll-mt-24 border-t border-white/10 bg-[#070b12]">
        <div className="w-full px-5 py-16 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                <GridViewOutlinedIcon sx={{ fontSize: 16 }} />
                My Projects
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Featured Work</h2>
            </div>
            <SectionLink href="https://github.com/devshakur">View All Projects</SectionLink>
          </div>

          <div className="relative mt-10">
            <ul
              ref={projectsRowRef}
              onScroll={updateScrollButtons}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-1"
            >
              {PROJECTS.map((project) => (
                <li
                  key={project.name}
                  className="group flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101820] transition hover:border-white/20 sm:w-[380px] lg:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
                >
                  <div className="relative overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.name}
                        className="h-44 w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-[#0d1924] via-[#101820] to-emerald-950/60">
                        <span className="text-xl font-semibold tracking-tight text-white/25">
                          {project.name}
                        </span>
                      </div>
                    )}
                    {project.video && (
                      <button
                        type="button"
                        onClick={() => setActiveVideoProject(project)}
                        aria-label={`Watch ${project.name} demo video`}
                        className="absolute inset-0 flex items-center justify-center bg-[#070b12]/35 transition hover:bg-[#070b12]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#070b12]/80 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition group-hover:border-emerald-400/60 group-hover:bg-emerald-400/20">
                          <PlayArrowRoundedIcon sx={{ fontSize: 18 }} className="text-emerald-400" />
                          Watch Demo
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                        {project.subtitle && (
                          <p className="mt-0.5 text-xs font-medium text-emerald-400">
                            {project.subtitle}
                          </p>
                        )}
                      </div>
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.name} live site`}
                          title="Live Site"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-emerald-400"
                        >
                          <LinkIcon sx={{ fontSize: 18 }} />
                        </a>
                      ) : (
                        project.status && (
                          <span className="shrink-0 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                            {project.status}
                          </span>
                        )
                      )}
                    </div>

                    <div className="mt-4 space-y-3 text-[13px] leading-relaxed text-white/60">
                      <p>
                        <span className="font-semibold text-white">The problem:</span>{" "}
                        {project.problem}
                      </p>
                      <p>
                        <span className="font-semibold text-white">My solution:</span>{" "}
                        {project.solution}
                      </p>
                      {project.contributions?.length > 0 && (
                        <div>
                          <p className="font-semibold text-white">My contribution:</p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-white/60">
                            {project.contributions.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {project.tags?.length > 0 && (
                      <div className="mt-auto pt-4">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
                          Technologies
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-white/70"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollProjects(-1)}
                aria-label="Scroll projects left"
                className="absolute -left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#101820] text-white shadow-lg transition hover:border-emerald-400/60 hover:bg-emerald-400/15 hover:text-emerald-400"
              >
                <ChevronLeftIcon sx={{ fontSize: 22 }} />
              </button>
            )}
            {canScrollRight && (
              <button
                type="button"
                onClick={() => scrollProjects(1)}
                aria-label="Scroll projects right"
                className="absolute -right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#101820] text-white shadow-lg transition hover:border-emerald-400/60 hover:bg-emerald-400/15 hover:text-emerald-400"
              >
                <ChevronRightIcon sx={{ fontSize: 22 }} />
              </button>
            )}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-t border-white/10 bg-[#070b12]">
        <div className="w-full px-5 py-16 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                <WorkOutlineOutlinedIcon sx={{ fontSize: 16 }} />
                Experience
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">My Journey</h2>
            </div>
            <SectionLink href={CV_HREF}>View Full Resume</SectionLink>
          </div>

          <ul className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            {EXPERIENCE.map((job) => (
              <li
                key={`${job.company}-${job.years}`}
                className="relative border-l border-white/15 pl-6"
              >
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-[#070b12]" />
                <p className="text-sm font-medium text-emerald-400">{job.years}</p>
                <h3 className="mt-3 text-base font-semibold">{job.role}</h3>
                <p className="mt-1 text-sm text-white/70">{job.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/45">{job.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-white/10 bg-[#070b12]">
        <div className="grid w-full items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-12 xl:px-16">
          <div>
            <p className="text-sm font-medium text-emerald-400">Get in touch</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s work together
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">
              I&apos;m always open to discussing new projects, creative ideas or opportunities.
              Feel free to reach out.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="mailto:devshakur23@gmail.com"
                className="inline-flex items-center rounded-full bg-[#3DFF8A] px-5 py-2.5 text-sm font-semibold text-[#062014] no-underline transition hover:bg-[#64ff9f]"
              >
                Send Message
              </a>
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 no-underline transition hover:border-white/30 hover:text-white"
                >
                  <Icon sx={{ fontSize: 18 }} />
                </a>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 120 140" className="hidden h-36 w-32 text-emerald-400 lg:block" aria-hidden>
            <path d="M60 130c18-28 28-48 28-68 0-22-14-40-28-52C46 22 32 40 32 62c0 20 10 40 28 68z" fill="currentColor" opacity="0.85" />
            <path d="M60 118c8-16 12-28 12-40 0-10-6-20-12-28-6 8-12 18-12 28 0 12 4 24 12 40z" fill="#062014" opacity="0.35" />
          </svg>
        </div>

        <footer className="border-t border-white/10">
          <div className="flex w-full flex-col gap-4 px-5 py-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12 xl:px-16">
            <p>© {new Date().getFullYear()} Abdulshakur Dauda. All rights reserved.</p>
            <ul className="flex flex-wrap gap-4">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-white/45 no-underline transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </section>
      {activeVideoProject && activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideoProject.name} demo video`}
          onClick={() => setActiveVideoProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#101820] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-semibold text-white">
                  {activeVideoProject.name} — Demo
                </h3>
                {activeVideoProject.link ? (
                  <a
                    href={activeVideoProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70 no-underline transition hover:border-emerald-400/50 hover:text-emerald-400"
                  >
                    Live Site
                    <LinkIcon sx={{ fontSize: 14 }} />
                  </a>
                ) : (
                  activeVideoProject.status && (
                    <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                      {activeVideoProject.status} · Not deployed
                    </span>
                  )
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoProject(null)}
                aria-label="Close video modal"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-white/30 hover:text-white"
              >
                <CloseIcon sx={{ fontSize: 18 }} />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              {activeVideo.type === "iframe" ? (
                <iframe
                  src={activeVideo.src}
                  title={`${activeVideoProject.name} demo video`}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <video
                  src={activeVideo.src}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default PageSections;
