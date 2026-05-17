"use client";

export default function Portfolio() {
    const skills = {
        languages: ["C", "C++", "JavaScript", "C#"],
        frontend: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
        backend: [".NET", "ASP.NET Core", "MVC", "Entity Framework", "ADO.NET", "LINQ", "JWT", "REST API"],
        database: ["SQL"],
        tools: ["Git", "GitHub", "VS Code"],
        concepts: ["REST APIs", "JWT Authentication", "DSA", "OOP", "DBMS"]
    };

    return (
        <div className="min-h-screen bg-black text-white font-sans">
            <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-black/60 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-wide">Divya Parashar</h1>
                    <div className="hidden md:flex gap-8 text-sm text-gray-300">
                        <a href="#about" className="hover:text-white transition">About</a>
                        <a href="#skills" className="hover:text-white transition">Skills</a>
                        <a href="#projects" className="hover:text-white transition">Projects</a>
                        <a href="#education" className="hover:text-white transition">Education</a>
                        <a href="#contact" className="hover:text-white transition">Contact</a>
                    </div>
                </div>
            </nav>

            <section className="relative overflow-hidden pt-40 pb-28 px-6">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20"></div>
                <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">Full Stack Developer</p>
                        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
                            Building Modern
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                                Web Experiences
                            </span>
                        </h1>
                        <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mb-10">
                            Information Technology student passionate about full-stack development, RESTful APIs,
                            scalable backend systems, and responsive frontend applications using React.js and .NET technologies.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="https://github.com/Divya065"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
                            >
                                View GitHub
                            </a>
                            <a
                                href="https://www.linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>

                    <div className="relative flex justify-center">
                        <div className="absolute w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl"></div>
                        <div className="relative bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-xl shadow-2xl max-w-md w-full">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-bold">Developer Profile</h2>
                                    <p className="text-gray-400 mt-1">ABES Engineering College</p>
                                </div>
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500"></div>
                            </div>

                            <div className="space-y-5 text-gray-300">
                                <div className="flex justify-between border-b border-white/10 pb-3">
                                    <span>CGPA</span>
                                    <span className="font-semibold text-white">7.738</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-3">
                                    <span>Frontend</span>
                                    <span className="font-semibold text-white">React.js</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-3">
                                    <span>Backend</span>
                                    <span className="font-semibold text-white">ASP.NET Core</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-3">
                                    <span>Database</span>
                                    <span className="font-semibold text-white">SQL</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Focus</span>
                                    <span className="font-semibold text-white">REST APIs</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="about" className="py-24 px-6 border-t border-white/10">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-cyan-400 font-semibold mb-4">ABOUT ME</p>
                        <h2 className="text-4xl font-bold mb-6">Turning Ideas into Functional Applications</h2>
                        <p className="text-gray-300 leading-relaxed text-lg mb-6">
                            I am a B.Tech Information Technology student with a strong interest in building scalable web applications
                            and solving real-world problems through technology. I enjoy creating responsive user interfaces,
                            integrating APIs, and developing secure backend systems.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            My expertise includes full-stack development using React.js and .NET technologies, database management,
                            authentication systems, and modular coding practices that improve maintainability and scalability.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
                            <h3 className="text-4xl font-black mb-2">1+</h3>
                            <p className="text-gray-400">Full Stack Projects</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
                            <h3 className="text-4xl font-black mb-2">Top 50</h3>
                            <p className="text-gray-400">SIH Internal Rank</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
                            <h3 className="text-4xl font-black mb-2">7.738</h3>
                            <p className="text-gray-400">Current CGPA</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
                            <h3 className="text-4xl font-black mb-2">2027</h3>
                            <p className="text-gray-400">Graduation Year</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="skills" className="py-24 px-6 bg-white/[0.02] border-y border-white/10">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 text-center">
                        <p className="text-cyan-400 font-semibold mb-4">TECH STACK</p>
                        <h2 className="text-5xl font-bold">Skills & Technologies</h2>
                    </div>

                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {Object.entries(skills).map(([category, items]) => (
                            <div
                                key={category}
                                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition duration-300"
                            >
                                <h3 className="text-2xl font-bold capitalize mb-6">
                                    {category.replace(/([A-Z])/g, " $1")}
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {items.map((item) => (
                                        <span
                                            key={item}
                                            className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm text-gray-200"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="projects" className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16">
                        <p className="text-cyan-400 font-semibold mb-4">FEATURED PROJECT</p>
                        <h2 className="text-5xl font-bold">Projects</h2>
                    </div>

                    <div className="bg-gradient-to-br from-white/5 to-white/[0.03] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
                        <div className="grid lg:grid-cols-2">
                            <div className="p-10 md:p-14">
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                                        Full Stack Project
                                    </span>
                                    <span className="text-gray-400">2025</span>
                                </div>

                                <h3 className="text-4xl font-bold mb-6">Inventory Management System</h3>

                                <p className="text-gray-300 leading-relaxed mb-8">
                                    Developed a full-stack Inventory Management System to streamline stock management,
                                    monitor inventory availability, and provide seamless product management using modern web technologies.
                                </p>

                                <div className="grid sm:grid-cols-2 gap-4 mb-10">
                                    {[
                                        "Complete CRUD Operations",
                                        "RESTful API Integration",
                                        "Responsive UI Design",
                                        "Inventory Tracking",
                                        "Real-Time Updates",
                                        "Database Management",
                                        "Modular Architecture",
                                        "Frontend & Backend Integration"
                                    ].map((feature) => (
                                        <div
                                            key={feature}
                                            className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4"
                                        >
                                            <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                                            <span className="text-gray-200 text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {["React.js", "Node.js", "REST API", "Database"].map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 text-sm"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="relative flex items-center justify-center min-h-[500px] overflow-hidden p-8 bg-gradient-to-br from-cyan-500/10 to-purple-500/10">
                                <img
                                    src="C:/Users/sharm/source/repos/Project 1/Project 1/public/inventory-preview.png"
                                    alt="Inventory Management Project"
                                    className="rounded-[2rem] border border-white/10 shadow-2xl object-cover w-full max-w-2xl"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between text-sm text-gray-400 mt-8">
                        <span>Project UI Preview</span>
                        <span>Live Data Management</span>
                    </div>
                </div>
        </div>
            </div >
          </div >
        </div >
      </section >

      <section id="education" className="py-24 px-6 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-cyan-400 font-semibold mb-4">ACADEMICS</p>
            <h2 className="text-5xl font-bold">Education & Achievements</h2>
          </div>

          <div className="space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold">ABES Engineering College</h3>
                <p className="text-gray-400 mt-2">B.Tech in Information Technology (AKTU)</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold">2023 - 2027</p>
                <p className="text-cyan-400">CGPA: 7.738</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-6">Certifications</h3>
                <ul className="space-y-4 text-gray-300">
                  <li>• NPTEL Certifications in Data Science, C Programming, and Discrete Mathematics</li>
                  <li>• Data Structures and Algorithms Certification by Infosys Springboard</li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-6">Achievements</h3>
                <ul className="space-y-4 text-gray-300">
                  <li>• Qualified for Smart India Hackathon 2025 Internal National Nomination Round</li>
                  <li>• Ranked among Top 50 teams from 328 entries</li>
                  <li>• Continuous learner with multiple IIT certifications</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-cyan-400 font-semibold mb-4">CONTACT</p>
          <h2 className="text-5xl font-bold mb-8">Let’s Build Something Great</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-12">
            Open to internships, collaborations, and opportunities related to full-stack web development,
            backend engineering, and software development.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-3">Phone</h3>
              <p className="text-gray-400">+91-8272024475</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-3">Email</h3>
              <p className="text-gray-400 break-all">divyaparashar165@gmail.com</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-3">Location</h3>
              <p className="text-gray-400">Meerut, Uttar Pradesh</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/divya-parashar"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
            >
              LinkedIn Profile
            </a>

            <a
              href="https://github.com/Divya065"
              target="_blank"
                rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 px-6 text-center text-gray-500">
        <p>© 2026 Divya Parashar. Built with React.js and Tailwind CSS.</p>
      </footer>
    </div >
  );
}
