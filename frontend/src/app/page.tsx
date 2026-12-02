
const projects = [
  {
    number: "01",
    name: "WoodHub",
    category: "Business Website",
    description:
      "A digital experience for a modern carpentry business, focused on presenting products and services.",
    color: "bg-[#B9F36B]",
    text: "text-[#101113]",
    type: "BUSINESS",
  },
  {
    number: "02",
    name: "RentHub",
    category: "Web Application",
    description:
      "A project exploring a simpler and more accessible rental experience.",
    color: "bg-[#FF633E]",
    text: "text-[#101113]",
    type: "APPLICATION",
  },
  {
    number: "03",
    name: "SPICEORA",
    category: "Management System",
    description:
      "An Indian spice export and farm-to-inventory management system concept.",
    color: "bg-[#D8C9A8]",
    text: "text-[#101113]",
    type: "MANAGEMENT",
  },
];

const skills = [
  {
    category: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend & Programming",
    items: ["Node.js", "Python", "SQL"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "GitHub", "VS Code", "npm"],
  },
];

const services = [
  "Portfolio Websites",
  "Business Websites",
  "Full-Stack Applications",
  "Admin Dashboards",
  "E-commerce Websites",
];

const journey = [
  {
    label: "EDUCATION",
    title: "B.Sc. Information Technology",
    description:
      "Artificial Intelligence & Machine Learning",
    detail: "Gokul Global University · Expected 2028",
  },
  {
    label: "PROJECTS",
    title: "Learning by building",
    description:
      "Exploring web development through projects like WoodHub, RentHub and SPICEORA.",
    detail: "Practical development experience",
  },
  {
    label: "CURRENTLY",
    title: "Growing as a developer",
    description:
      "Learning modern web technologies and improving my ability to build complete digital products.",
    detail: "Always learning. Always building.",
  },
];

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <p className="mb-7 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-[#B9F36B]">
      <span className="text-white/35">{number}</span>
      {children}
    </p>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
      ↗
    </span>
  );
}

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-hidden bg-[#101113] text-[#F3F0E9]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#101113]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12">
          <a
            href="#top"
            aria-label="Maahin Suthar homepage"
            className="text-xl font-bold tracking-tight"
          >
            MAAHIN<span className="text-[#B9F36B]">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-white/60 md:flex">
            <a href="#about" className="transition hover:text-[#B9F36B]">About</a>
            <a href="#work" className="transition hover:text-[#B9F36B]">Projects</a>
            <a href="#skills" className="transition hover:text-[#B9F36B]">Skills</a>
            <a href="#journey" className="transition hover:text-[#B9F36B]">Journey</a>
            <a href="#services" className="transition hover:text-[#B9F36B]">Services</a>
          </div>

          <a
            href="#contact"
            className="hidden rounded-full border border-white/20 px-5 py-3 text-sm transition hover:border-[#B9F36B] hover:text-[#B9F36B] sm:inline-flex"
          >
            Let's Talk ↗
          </a>

          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-white/20 px-4 py-2 text-sm">
              Menu +
            </summary>
            <div className="absolute right-0 top-12 flex w-48 flex-col gap-4 rounded-xl border border-white/10 bg-[#1A1C1F] p-5 text-sm shadow-2xl">
              <a href="#about">About</a>
              <a href="#work">Projects</a>
              <a href="#skills">Skills</a>
              <a href="#journey">Journey</a>
              <a href="#services">Services</a>
              <a href="#contact" className="text-[#B9F36B]">Let's Talk ↗</a>
            </div>
          </details>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative mx-auto grid max-w-[1440px] gap-16 px-6 pb-28 pt-24 md:grid-cols-[1.2fr_0.8fr] md:items-center md:px-12 md:pb-36 md:pt-32">
        <div className="relative z-10">
          <div className="mb-9 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#B9F36B] shadow-[0_0_16px_#B9F36B]" />
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">
              Full Stack Developer · India
            </p>
          </div>

          <h1 className="max-w-5xl text-[clamp(3.5rem,8.2vw,7.8rem)] font-semibold leading-[0.99] tracking-[-0.075em]">
            Building ideas
            <br />
            into <span className="text-[#B9F36B]">digital</span>
            <br />
            experiences<span className="text-[#FF633E]">.</span>
          </h1>

          <div className="mt-12 flex flex-col gap-9 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-base leading-8 text-white/55">
              I'm Maahin Suthar, a developer passionate about creating
              modern websites, useful applications and meaningful
              digital experiences.
            </p>

            <a
              href="#work"
              className="group inline-flex w-fit shrink-0 items-center gap-5 rounded-full bg-[#B9F36B] px-7 py-4 text-sm font-semibold text-[#101113] transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Explore my work <Arrow />
            </a>
          </div>
        </div>

        {/* CREATIVE VISUAL */}
        <div className="relative mx-auto flex aspect-[4/5] w-full max-w-[390px] items-center justify-center overflow-hidden rounded-[220px] border border-white/10 bg-[#1A1C1F]">
          <div className="absolute -left-5 top-12 h-52 w-52 rounded-full bg-[#B9F36B]/20 blur-[85px]" />
          <div className="absolute -bottom-5 right-0 h-56 w-56 rounded-full bg-[#FF633E]/20 blur-[90px]" />

          <div className="absolute h-[80%] w-[80%] rounded-full border border-white/[0.09]" />
          <div className="absolute h-[65%] w-[65%] rounded-full border border-dashed border-[#B9F36B]/30" />

          <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-[#B9F36B] text-7xl font-bold tracking-tighter text-[#101113] shadow-[0_0_70px_rgba(185,243,107,0.12)] transition duration-500 hover:scale-110">
            M.
          </div>

          <span className="absolute right-10 top-12 text-3xl text-[#B9F36B]">✳</span>
          <span className="absolute bottom-28 left-10 text-2xl text-[#FF633E]">✳</span>

          <p className="absolute bottom-10 text-[10px] uppercase tracking-[0.32em] text-white/45">
            Creativity meets code
          </p>
        </div>

        <span className="absolute bottom-8 right-12 hidden text-[10px] uppercase tracking-[0.25em] text-white/25 md:block">
          Scroll to explore ↓
        </span>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="border-t border-white/10 px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <SectionLabel number="01 /">A little about me</SectionLabel>

          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <h2 className="max-w-xl text-4xl font-medium leading-[1.12] tracking-tight md:text-6xl">
              Not just writing code.
              <span className="text-white/35"> Creating experiences.</span>
            </h2>

            <div>
              <p className="text-xl leading-[1.8] text-white/65 md:text-2xl">
                I enjoy turning ideas into practical digital products.
                From designing interfaces to developing full-stack
                applications, I love exploring how technology can solve
                real-world problems.
              </p>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/40">
                I'm currently pursuing Information Technology with a
                focus on Artificial Intelligence and Machine Learning.
                Along the way, I'm building projects, learning new tools
                and improving my approach to development.
              </p>

              <a
                href="#journey"
                className="group mt-9 inline-flex items-center gap-3 border-b border-[#B9F36B] pb-2 text-sm text-[#B9F36B]"
              >
                Explore my journey <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" className="bg-[#191B1E] px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <SectionLabel number="02 /">Selected work</SectionLabel>
              <h2 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl">
                Things I've <span className="text-white/30">built.</span>
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-white/45">
              A selection of projects, experiments and ideas brought to life.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101113] transition duration-500 hover:-translate-y-2 hover:border-white/25"
              >
                <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${project.color}`}>
                  <span className={`absolute left-6 top-6 text-[10px] font-medium tracking-[0.2em] ${project.text}`}>
                    PROJECT / {project.number}
                  </span>

                  <span className={`text-center text-4xl font-bold tracking-[-0.06em] transition duration-500 group-hover:scale-110 sm:text-5xl ${project.text}`}>
                    {project.name}
                  </span>

                  <span className={`absolute bottom-6 right-6 text-2xl ${project.text}`}>
                    ↗
                  </span>

                  <span className={`absolute bottom-6 left-6 text-[9px] tracking-[0.2em] ${project.text}`}>
                    {project.type}
                  </span>
                </div>

                <div className="p-7">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#B9F36B]">
                    {project.category}
                  </p>

                  <h3 className="mb-3 text-2xl font-semibold">
                    {project.name}
                  </h3>

                  <p className="text-sm leading-7 text-white/50">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-white/30">
            Project descriptions are introductory summaries. Detailed case
            studies and screenshots will be added after project verification.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <SectionLabel number="03 /">My toolkit</SectionLabel>

          <div className="grid gap-14 md:grid-cols-2 md:gap-20">
            <div>
              <h2 className="text-5xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-7xl">
                Tools for
                <span className="text-white/30"> building ideas.</span>
              </h2>

              <p className="mt-8 max-w-md text-base leading-8 text-white/50">
                The technologies and tools I use or explore while
                learning to create modern digital experiences.
              </p>
            </div>

            <div className="space-y-10">
              {skills.map((group, index) => (
                <div key={group.category} className="border-b border-white/10 pb-9">
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-white/80">
                      {group.category}
                    </h3>
                    <span className="text-xs text-[#B9F36B]">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/15 px-4 py-3 text-sm text-white/60 transition duration-300 hover:border-[#B9F36B] hover:bg-[#B9F36B]/5 hover:text-[#B9F36B]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-xs leading-6 text-white/30">
            This is an editable starter list. Keep only technologies you
            have actually used or are currently learning.
          </p>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="bg-[#1A1C1F] px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <SectionLabel number="04 /">My journey</SectionLabel>

          <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="text-5xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-7xl">
              Learning.
              <br />
              Building.
              <br />
              <span className="text-white/30">Growing.</span>
            </h2>

            <p className="max-w-md text-base leading-8 text-white/50 md:justify-self-end">
              Every project is a chance to learn something new.
              My journey is about staying curious, experimenting
              with ideas and becoming a better developer.
            </p>
          </div>

          <div className="border-t border-white/15">
            {journey.map((item) => (
              <article
                key={item.label}
                className="grid gap-5 border-b border-white/15 py-9 md:grid-cols-[180px_1fr_1fr] md:items-start"
              >
                <span className="text-xs tracking-[0.2em] text-[#B9F36B]">
                  {item.label}
                </span>

                <div>
                  <h3 className="text-2xl font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">
                    {item.description}
                  </p>
                </div>

                <p className="text-sm text-white/35 md:justify-self-end">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NOW LEARNING */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-10 rounded-3xl border border-white/10 bg-[#191B1E] p-8 md:grid-cols-[1fr_1fr] md:p-14">
          <div>
            <SectionLabel number="05 /">Currently exploring</SectionLabel>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              What's on
              <span className="text-white/30"> my mind.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-white/65">
              I'm focused on improving my full-stack development
              skills, understanding how complete applications work
              and turning ideas into useful products.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-[#B9F36B]">
              <span className="h-2 w-2 rounded-full bg-[#B9F36B]" />
              Always learning something new
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-28 md:px-12 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <SectionLabel number="06 /">What I can do</SectionLabel>

          <h2 className="mb-16 max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-7xl">
            Turning your ideas
            <span className="text-white/30"> into reality.</span>
          </h2>

          <div className="grid border-t border-white/15 sm:grid-cols-2">
            {services.map((service, index) => (
              <div
                key={service}
                className="group flex items-center justify-between border-b border-white/15 py-7 sm:pr-8"
              >
                <div className="flex items-center gap-5">
                  <span className="text-xs text-[#B9F36B]">
                    0{index + 1}
                  </span>
                  <h3 className="text-lg transition group-hover:translate-x-1 md:text-xl">
                    {service}
                  </h3>
                </div>

                <span className="text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#B9F36B]">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#B9F36B] px-6 py-28 text-[#101113] md:px-12 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-9 text-[11px] font-semibold uppercase tracking-[0.25em]">
            07 / Have a project in mind?
          </p>

          <h2 className="max-w-5xl text-6xl font-semibold leading-[0.98] tracking-[-0.075em] md:text-8xl">
            Let's build
            <br />
            something
            <br />
            meaningful<span className="text-[#FF633E]">.</span>
          </h2>

          <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-base leading-8 text-[#101113]/65">
              Have an idea, a project or just want to connect?
              I'd love to hear from you.
            </p>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="group inline-flex w-fit items-center gap-5 border-b border-[#101113] pb-3 text-lg font-semibold transition hover:gap-9"
            >
              Get in touch <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#101113] px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#top" className="text-xl font-bold tracking-tight">
              MAAHIN<span className="text-[#B9F36B]">.</span>
            </a>
            <p className="mt-3 text-xs text-white/35">
             © 2026 Maahin Suthar. All rights reserved.
            </p>
          </div>

          <p className="text-sm text-white/35">
            Designed with intention. Built with code.
          </p>

          <div className="flex items-center gap-6 text-sm text-white/55">
            <a
              href="https://github.com/maahin132"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#B9F36B]"
            >
              GitHub ↗
            </a>

            <a
              href="#contact"
              className="transition hover:text-[#B9F36B]"
            >
              Contact ↗
            </a>

            <a
              href="#top"
              className="transition hover:text-[#B9F36B]"
            >
              Top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
