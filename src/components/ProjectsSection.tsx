import FadeIn from './FadeIn';
import { motion, useReducedMotion } from 'framer-motion';

interface ProjectData {
  number: string;
  category: string;
  name: string;
  liveUrl: string;
  summary: string;
  highlights: string[];
  techStack: string[];
}

const PROJECTS: ProjectData[] = [
  {
    number: '01',
    category: 'Personal Project · MERN Stack',
    name: 'Restaurant Reservations Management System',
    liveUrl: 'https://restaurant-reservation-frontend-six.vercel.app',
    summary:
      'A reservation platform for customers and admins with role-based access, booking flows, and controls to prevent double bookings and capacity conflicts.',
    highlights: [
      'Built customer booking, viewing, and cancellation flows with a clean React front end.',
      'Added admin-side booking and table management with filters for day-to-day operations.',
      'Implemented JWT authentication and backend validation for secure access and data integrity.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
  },
  {
    number: '02',
    category: 'Personal Project · AI Web App',
    name: 'Internship Risk Detector',
    liveUrl: 'https://internship-risk-detector.vercel.app/',
    summary:
      'An AI-powered web app that analyzes internships and flags potential risks using a full stack React, Node.js, and Python workflow.',
    highlights: [
      'Designed secure REST APIs to connect the frontend and backend cleanly.',
      'Integrated agentic AI for automated risk assessment and decision support.',
      'Tested and debugged the workflow with Thunder Client for dependable API behavior.',
    ],
    techStack: ['React.js', 'Node.js', 'Python', 'Agentic AI', 'REST API', 'Thunder Client'],
  },
];

const ProjectCard = ({ project }: { project: ProjectData }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="mx-auto w-full cursor-grab rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 active:cursor-grabbing sm:rounded-[50px] sm:p-7 md:rounded-[60px] md:p-8"
      whileHover={reduceMotion ? undefined : { y: -10, scale: 1.012 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      drag={reduceMotion ? false : 'x'}
      dragConstraints={{ left: -18, right: 18 }}
      dragElastic={0.12}
      dragTransition={{ bounceStiffness: 420, bounceDamping: 24 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.7 }}
    >
      <div className="flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-6 md:gap-8">
            <div
              className="shrink-0 font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
            >
              {project.number}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1 sm:pt-3 md:pt-4">
              <span
                className="font-light uppercase tracking-widest text-[#D7E2EA]/60"
                style={{ fontSize: 'clamp(0.65rem, 1.2vw, 1rem)' }}
              >
                {project.category}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA] leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full border border-[#D7E2EA]/20 px-4 py-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#D7E2EA]/70 transition-colors hover:border-[#D7E2EA]/60 hover:text-[#D7E2EA]"
          >
            Live link
          </a>
        </div>

        <p
          className="max-w-3xl font-light leading-relaxed text-[#D7E2EA]/80"
          style={{ fontSize: 'clamp(0.95rem, 1.7vw, 1.2rem)' }}
        >
          {project.summary}
        </p>

        <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr] md:gap-8">
          <div className="rounded-[28px] border border-[#D7E2EA]/10 bg-[#D7E2EA]/[0.03] p-5 sm:p-6">
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-[#D7E2EA]/50">
              What I built
            </h4>
            <ul className="space-y-3 text-[#D7E2EA]/85">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D7E2EA]/70" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] border border-[#D7E2EA]/10 bg-[#D7E2EA]/[0.03] p-5 sm:p-6">
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-[#D7E2EA]/50">
              Tech stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#D7E2EA]/15 bg-[#D7E2EA]/[0.04] px-3 py-1.5 text-sm text-[#D7E2EA]/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-6xl space-y-6 sm:space-y-8 md:space-y-10">
        {PROJECTS.map((project, i) => (
          <FadeIn key={project.number} delay={i * 0.12} y={30}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
