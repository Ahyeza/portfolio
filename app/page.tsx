import ContactForm from './ContactForm';
import ThemeToggle from './ThemeToggle';
const skills = [
  {
    category: 'Frontend Development',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    category: 'Software Testing & QA',
    items: [
      'Application Testing',
      'Defect Analysis',
      'UAT Validation',
      'AI Application Testing',
    ],
  },
  {
    category: 'Technical Support',
    items: [
      'Technical Troubleshooting',
      'Application Support',
      'Backend Investigation',
      'Application Logs Analysis',
    ],
  },
  {
    category: 'Professional Skills',
    items: [
      'Technical Documentation',
      'Project Coordination',
      'Client Communication',
      'Team Collaboration',
    ],
  },
];

const expertise = [
  {
    icon: '⌘',
    title: 'Application Development',
    description:
      'Experience investigating application behavior, supporting fixes, validating features, and exploring modern web development technologies.',
  },
  {
    icon: '◈',
    title: 'Software Testing & QA',
    description:
      'Experienced in reproducing defects, analyzing issues, validating fixes, and testing application functionality.',
  },
  {
    icon: '⌕',
    title: 'Technical Troubleshooting',
    description:
      'Investigating frontend and backend issues using application logs, diagnostic information, and technical findings.',
  },
  {
    icon: '✳',
    title: 'AI Application Testing',
    description:
      'Testing AI-powered tools and newly developed application features to identify defects and validate expected behavior.',
  },
];

const experience = [
  {
    role: 'Associate Software Engineer / Package App Developer',
    company: 'Accenture Inc.',
    period: 'March 2025 – Present',
    description:
      'Handle application defects and technical issues from Operations, client stakeholders, monitoring, and UAT, from investigation through resolution and validation.',
    responsibilities: [
      'Reproduce and investigate frontend and backend issues using application logs and diagnostic information.',
      'Document technical findings, resolution steps, and supporting evidence in bug management systems.',
      'Coordinate with UAT, Engineering, Encoding, and other technical teams.',
      'Implement or support fixes, then retest and validate resolved issues.',
      'Test newly developed AI-powered tools and application features.',
      'Support application deployment, integration, releases, monitoring, and post-update validation.',
    ],
  },
  {
    role: 'Sales and Marketing',
    company: 'SBCCOM IT Solutions',
    period: 'March 2024 – March 2025',
    description:
      'Supported IT and security system projects from bidding and requirements gathering through implementation and completion.',
    responsibilities: [
      'Coordinated with clients, suppliers, engineers, and operational teams.',
      'Participated in bidding and site visits and gathered project requirements.',
      'Supported project proposals, purchasing, and resource coordination.',
      'Supervised project implementation and checked work quality.',
      'Prepared project and marketing materials.',
    ],
  },
  {
    role: 'Receptionist',
    company: 'Bag of Beans Cafe and Restaurant',
    period: 'June 2023 – March 2024',
    description:
      'Handled customer inquiries, reservations, and service requests while supporting smooth daily operations.',
    responsibilities: [
      'Handled customer inquiries and reservations.',
      'Maintained accurate records and timely communication.',
      'Coordinated with internal teams to address customer concerns.',
      'Supported efficient daily operations.',
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0b0f] text-white">
      {/* NAVIGATION */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0b0b0f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-bold">
            A.<span className="text-violet-400">A.</span>
          </a>

          <div className="hidden items-center gap-6 text-sm text-gray-400 md:flex">
            <a href="#about" className="hover:text-violet-400">
              About
            </a>
            <a href="#skills" className="hover:text-violet-400">
              Skills
            </a>
            <a href="#expertise" className="hover:text-violet-400">
              Expertise
            </a>
            <a href="#experience" className="hover:text-violet-400">
              Experience
            </a>
            <a href="#education" className="hover:text-violet-400">
              Education
            </a>
            <a href="#contact" className="hover:text-violet-400">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
              href="#contact"
              className="rounded-full border border-violet-400/50 px-5 py-2 text-sm text-violet-300 transition hover:bg-violet-400 hover:text-black"
            >
              Let's Talk ↗
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-[760px] items-center px-6 py-20"
      >
        <div className="absolute left-1/2 top-1/2 -z-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="animate-fade-up relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 min-[700px]:grid-cols-[minmax(0,1fr)_260px] min-[700px]:gap-10">
          {/* LEFT CONTENT */}
          <div className="order-2 flex flex-col items-start min-[700px]:order-1">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2 text-sm text-green-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Associate Software Engineer at Accenture
            </div>

            <p className="mb-3 text-base uppercase tracking-[0.3em] text-violet-400">
              Hello, I'm
            </p>

            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-7xl">
              Ahyeza Mae Aizel
              <span className="block text-violet-400">Arangilan.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 lg:text-lg">
              An IT professional experienced in application behaviour analysis,
              software testing, defect investigation, and technical
              troubleshooting. Passionate about technology, problem-solving, and
              building reliable digital solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#experience"
                className="rounded-full bg-violet-500 px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:bg-violet-400"
              >
                Explore My Experience ↗
              </a>

              <a
                href="https://github.com/Ahyeza/portfolio-assets/raw/refs/heads/main/ARANGILAN_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-violet-400 hover:text-violet-300"
              >
                View My Resume ↗
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-6 text-sm text-gray-500">
              <span>Philippines</span>
              <span>Software Testing</span>
              <span>Application Support</span>
              <span>Web Development</span>
            </div>
          </div>

          {/* RIGHT CONTENT - PROFILE PICTURE */}
          <div className="order-1 mb-6 flex justify-center min-[700px]:order-2 min-[700px]:mb-1">
            <div className="rounded-full border-4 border-violet-400/30 p-2 shadow-2xl shadow-violet-500/20">
              <img
                src="https://avatars.githubusercontent.com/u/127462648?s=400&u=1fa160a4d0ad5c08a9992f25752dfa57b463c1eb&v=4"
                alt="Ahyeza Mae Aizel Arangilan"
                className="h-28 w-28 rounded-full object-cover min-[480px]:h-28 min-[480px]:w-28 sm:h-40 sm:w-40 lg:h-64 lg:w-64"
              />
            </div>
          </div>
        </div>
      </section>
      {/* ABOUT ME */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
              01 / About Me
            </p>

            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Curious mind.
              <span className="block text-violet-400">Problem solver.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-gray-400">
            <p>
              Hello! I'm Ahyeza Mae Aizel Arangilan, an IT professional and
              Associate Software Engineer with experience in application
              behaviour analysis, software testing, technical troubleshooting,
              and IT project coordination.
            </p>

            <p>
              In my current role, I work on investigating and resolving
              application defects, analyzing frontend and backend issues,
              validating software fixes, and supporting application deployments
              and releases.
            </p>

            <p>
              I also participate in testing AI-powered tools and newly developed
              application features to help ensure functionality, reliability,
              and quality.
            </p>

            <p>
              With a Bachelor's degree in Information Technology and a growing
              interest in modern web development, I'm continuously expanding my
              knowledge of Next.js, React, TypeScript, and Tailwind CSS.
            </p>

            <p>
              I'm passionate about continuous learning, solving technical
              problems, and creating reliable digital solutions.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 border-t border-white/10 bg-[#101016] px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
            02 / Skills & Technologies
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            My technical toolkit
            <span className="text-violet-400">.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            A combination of technical knowledge, professional experience, and
            skills I continue to develop.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-violet-400/40"
              >
                <h3 className="text-xl font-semibold">{group.category}</h3>

                <div className="mt-6 flex flex-wrap gap-3">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 text-sm text-violet-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS OF EXPERTISE */}
      <section
        id="expertise"
        className="scroll-mt-24 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
            03 / Areas of Expertise
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            What I bring to the table
            <span className="text-violet-400">.</span>
          </h2>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {expertise.map((item) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-[#111116] p-8 transition duration-300 hover:-translate-y-2 hover:border-violet-400/40"
              >
                <span className="text-4xl text-violet-400">{item.icon}</span>

                <h3 className="mt-7 text-2xl font-semibold">{item.title}</h3>

                <p className="mt-4 leading-8 text-gray-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 border-t border-white/10 bg-[#101016] px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
            04 / Professional Experience
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            My career journey
            <span className="text-violet-400">.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            My professional experience across software engineering, IT
            solutions, and customer service.
          </p>

          <div className="mt-14 space-y-14">
            {experience.map((item) => (
              <article
                key={item.role}
                className="border-l-2 border-violet-400/50 pl-6 sm:pl-8"
              >
                <p className="text-sm font-medium text-violet-400">
                  {item.period}
                </p>

                <h3 className="mt-3 text-2xl font-bold">{item.role}</h3>

                <p className="mt-2 font-medium text-gray-300">{item.company}</p>

                <p className="mt-5 max-w-3xl leading-8 text-gray-400">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {item.responsibilities.map((task) => (
                    <li
                      key={task}
                      className="flex gap-3 text-sm leading-7 text-gray-400"
                    >
                      <span className="text-violet-400">✦</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section
        id="education"
        className="scroll-mt-24 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
            05 / Education
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Academic Background
            <span className="text-violet-400">.</span>
          </h2>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <p className="text-sm text-violet-400">August 2019 – August 2023</p>

            <h3 className="mt-4 text-2xl font-bold">
              Bachelor of Information Technology
            </h3>

            <p className="mt-3 text-gray-400">City College of Tagaytay</p>

            <span className="mt-5 inline-block rounded-full border border-green-400/30 bg-green-400/5 px-4 py-2 text-sm text-green-300">
              Graduate
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-white/10 bg-[#101016] px-6 py-28"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 text-sm uppercase tracking-[0.3em] text-violet-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
            Let's connect and
            <span className="block text-violet-400">
              create something meaningful.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-400">
            I'm open to professional opportunities, collaborations, and exciting
            challenges that allow me to grow in the technology industry. Feel
            free to reach out!
          </p>

          <div className="mx-auto mt-10 max-w-xl text-left">
            <ContactForm />
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/Ahyeza/portfolio-assets/raw/refs/heads/main/ARANGILAN_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:border-violet-400 hover:text-violet-300"
            >
              View My Resume ↗
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
            <a
              href="https://github.com/Ahyeza"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-violet-400"
            >
              GitHub ↗
            </a>

            <a
              href="mailto:ahyezaarangilan@gmail.com"
              className="transition hover:text-violet-400"
            >
              ahyezaarangilan@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Ahyeza Mae Aizel Arangilan. All rights
            reserved.
          </p>

          <a href="#home" className="transition hover:text-violet-400">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
