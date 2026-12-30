const skills = [
  "Java",
  "TypeScript",
  "JavaScript",
  "Python",
  "React",
  "Spring Boot",
  "Tailwind CSS",
  "Git",
]

const projects = [
  {
    name: "TurvaAppi",
    role: "Backend & DevOps",
    description:
      "A school safety app built in a 15-credit team project. I owned the backend architecture and DevOps setup, working in an English-speaking Scrum team.",
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      <main className="mx-auto max-w-2xl px-6 py-24 sm:py-32">
        {/* Hero */}
        <section>
          <p className="text-sm font-medium tracking-widest text-emerald-400 uppercase">
            Full Stack Developer
          </p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">
            Mark Mäkelä
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400">
            Final-year Business Economist (AMK) specializing in software
            development at Haaga-Helia. I build with Java, TypeScript, React
            and Spring Boot, and I use AI-assisted, agent-driven workflows to
            move fast without losing quality.
          </p>
        </section>

        {/* Skills */}
        <section className="mt-20">
          <h2 className="text-sm font-medium tracking-widest text-zinc-500 uppercase">
            Skills
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-300"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section className="mt-20">
          <h2 className="text-sm font-medium tracking-widest text-zinc-500 uppercase">
            Projects
          </h2>
          <div className="mt-4 space-y-4">
            {projects.map((project) => (
              <article
                key={project.name}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold">{project.name}</h3>
                  <span className="text-sm text-emerald-400">
                    {project.role}
                  </span>
                </div>
                <p className="mt-2 leading-relaxed text-zinc-400">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="mt-20">
          <h2 className="text-sm font-medium tracking-widest text-zinc-500 uppercase">
            Contact
          </h2>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-zinc-300">
            <a
              className="hover:text-emerald-400"
              href="mailto:makelamark@gmail.com"
            >
              makelamark@gmail.com
            </a>
            <a
              className="hover:text-emerald-400"
              href="https://marmakhh.github.io/"
            >
              marmakhh.github.io
            </a>
            <a
              className="hover:text-emerald-400"
              href="https://www.linkedin.com/in/mark-m%C3%A4kel%C3%A4-7b7895459"
            >
              LinkedIn
            </a>
          </div>
        </section>

        <footer className="mt-24 text-sm text-zinc-600">
          Helsinki, Finland
        </footer>
      </main>
    </div>
  )
}