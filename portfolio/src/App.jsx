"use client";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-lg border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Divya Parashar</h1>

          <div className="hidden md:flex gap-8 text-gray-300 text-sm">
            <a href="#about" className="hover:text-white">
              About
            </a>

            <a href="#skills" className="hover:text-white">
              Skills
            </a>

            <a href="#projects" className="hover:text-white">
              Projects
            </a>

            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section className="pt-40 pb-28 px-6 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
              Full Stack Developer
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Building Modern
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Web Applications
              </span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl">
              B.Tech Information Technology student passionate about React.js,
              .NET, REST APIs, and scalable full-stack development.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="https://github.com/Divya065"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/divya-parashar"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-lg">
            <h2 className="text-3xl font-bold mb-8">Developer Profile</h2>

            <div className="space-y-5 text-gray-300">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>College</span>
                <span className="text-white">ABES Engineering College</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>CGPA</span>
                <span className="text-white">7.738</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>Frontend</span>
                <span className="text-white">React.js</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-3">
                <span>Backend</span>
                <span className="text-white">ASP.NET Core</span>
              </div>

              <div className="flex justify-between">
                <span>Database</span>
                <span className="text-white">SQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-8">About Me</h2>

          <p className="text-gray-300 text-lg leading-relaxed">
            I am an Information Technology student with strong interest in
            full-stack web development, REST APIs, database management, and
            scalable backend systems. I enjoy building responsive applications
            with modern technologies like React.js and .NET.
          </p>
        </div>
      </section>

      <section
        id="skills"
        className="py-24 px-6 bg-white/[0.03] border-y border-white/10"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-14 text-center">Skills</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "C",
              "C++",
              "JavaScript",
              "C#",
              "React.js",
              "Tailwind CSS",
              ".NET",
              "ASP.NET Core",
              "Entity Framework",
              "SQL",
              "Git",
              "GitHub",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-14">Projects</h2>

          <div className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden grid lg:grid-cols-2">
            <div className="p-10">
              <p className="text-cyan-400 uppercase tracking-[0.25em] text-xs mb-3">
                Featured Project · 2025
              </p>

              <h3 className="text-4xl font-bold mb-3">ShopLedger</h3>

              <p className="text-purple-300 font-medium mb-6">
                Full-stack Shop Inventory & POS Platform
              </p>

              <p className="text-gray-300 leading-relaxed mb-6">
                Built a shop operations system with React, ASP.NET Core, and SQL
                Server for inventory, billing, and subscription-based multi-shop
                access — not just a stock list, but a counter-ready POS with
                payments, loans, and SaaS plans.
              </p>

              <ul className="text-gray-300 text-sm leading-relaxed space-y-2 mb-8 list-disc pl-5">
                <li>
                  Product inventory with full CRUD, live stock tracking,
                  low-stock alerts, and barcode search.
                </li>
                <li>
                  POS-style cart checkout with receipts, customer loans, and
                  Razorpay payments.
                </li>
                <li>
                  SaaS shop accounts with trial/paid plans, access locking, and
                  a Super Admin panel.
                </li>
                <li>
                  Secure REST APIs with JWT auth and per-shop data isolation.
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  "React.js",
                  "ASP.NET Core",
                  "SQL Server",
                  "JWT",
                  "Razorpay",
                  "POS",
                  "SaaS",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-purple-500/20 text-purple-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://github.com/Divya065/Inventory_Management_Frontend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white text-black font-semibold hover:scale-105 transition"
                >
                  GitHub
                </a>
                <a
                  href="https://inventory-management-frontend-khaki.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl border border-white/20 hover:bg-white/10 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>

            <div className="p-8 flex flex-col gap-4 bg-gradient-to-br from-cyan-500/10 to-purple-500/10">
              <img
                src="/shopledger-dashboard.png"
                alt="ShopLedger dashboard with sales, stock alerts, and operations"
                className="rounded-2xl border border-white/10 shadow-2xl w-full"
              />
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/shopledger-about.png"
                  alt="ShopLedger about page — catalog, sales, insights, and credit"
                  className="rounded-2xl border border-white/10 shadow-xl w-full"
                />
                <img
                  src="/shopledger-about-guest.png"
                  alt="ShopLedger guest about page with sign in and plans"
                  className="rounded-2xl border border-white/10 shadow-xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Contact</h2>

          <p className="text-gray-300 text-lg mb-10">
            Open to internships and opportunities in full-stack development.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-400">+91-8272024475</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-400">
                divyaparashar165@gmail.com
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-400">Meerut, Uttar Pradesh</p>
            </div>
          </div>

          <a
            href="https://www.linkedin.com/in/divya-parashar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
          >
            LinkedIn Profile
          </a>
        </div>
      </section>
    </div>
  );
}