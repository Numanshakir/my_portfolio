/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronRight,
  Code2,
  Cpu,
  Globe,
  Smartphone,
  Workflow,
  Database,
  Terminal,
  Layers,
  Award,
  BookOpen,
  Send
} from "lucide-react";
import { useState, useEffect } from "react";

const PROJECTS = [
  {
    title: "BuyPass AI",
    description: "One-stop solution for shopping in Pakistan. Discover products from verified sellers and make purchases seamlessly.",
    link: "https://play.google.com/store/search?q=buypass&c=apps&hl=en",
    tags: ["Flutter", "E-commerce", "AI"]
  },
  {
    title: "MCAT: King of the Curve",
    description: "AI-powered MCAT preparation app with personalized study plans, interactive question bank, and performance analytics.",
    link: "https://apps.apple.com/kw/app/mcat-king-of-the-curve/id1534662918",
    tags: ["Flutter", "Clean Architecture", "AI"]
  },
  {
    title: "ALL OUT Adventures",
    description: "Activity booking and management platform serving users across the UAE region. Solo mobile development.",
    link: "https://apps.apple.com/gb/app/all-out-trips-adventures-uae/id1670310616",
    tags: ["Flutter", "Booking", "UAE"]
  },
  {
    title: "Klick App",
    description: "Real-time social networking app enabling users to connect and meet instantly based on proximity.",
    link: "https://apps.apple.com/us/app/klick-app/id6444500663",
    tags: ["Mobile", "IOS", "Android", "Social", "Real-time"]
  },
  {
    title: "Smart HCM",
    description: "Enterprise HR management with biometric attendance, face recognition (TensorFlow), and location modules.",
    link: "https://apps.apple.com/pk/app/smarthcm/id1188304725",
    tags: ["Mobile", "IOS", "Android", "TensorFlow", "HR Tech"]
  },
  {
    title: "TRADERVERSE",
    description: "Social trading and education platform supporting stocks, crypto, ETFs, and digital assets.",
    link: "https://apps.apple.com/us/app/traderverse/id6502639753",
    tags: ["Mobile", "IOS", "Android", "Fintech", "Crypto"]
  },
  {
    title: "Arabii: Learning with AI",
    description: "Arabii is an AI-powered Arabic learning platform where tutors provide authentic content, and AI evaluates your English speaking skills.",
    link: "https://play.google.com/store/apps/details?id=com.arabiilearner.app&pcampaignid=web_share",
    tags: ["Mobile", "IOS", "Android", "AI", "Arabic"]
  },
  {
    title: "Star Bazaar",
    description: "StarBazaar is an online platform with the mission to have a centralised and accessible place where fans can connect with their favourite Stars for personalised video shoutouts for any occasion.",
    link: "https://play.google.com/store/apps/details?id=com.app.starbazaar&hl=en",
    tags: ["Mobile", "IOS", "Android", "AI", "Shoutouts", "Social"]
  },
  {
    title: "Trendi: Online fashion shop",
    description: "Welcome to Trendi. The fast and easy way to sell (or buy) fashion. Got stuff you don’t use, never used, or simply outgrew? Sell it.Take a photo. Publish. Sell. Buy.",
    link: "https://play.google.com/store/apps/details?id=com.threesouthlab.android.trendi&hl=en",
    tags: ["Mobile", "IOS", "Android", "E-commerce", "Fashion"]
  },
];

const EXPERIENCE = [
  {
    company: "SparkoSol",
    role: "Senior Software Engineer",
    period: "Sep 2024 - Present",
    location: "Multan",
    points: [
      "Designed and implemented scalable backend architecture using Node.js and NestJS.",
      "Built RESTful APIs from scratch including authentication (JWT) and authorization (RBAC).",
      "Developed workflow automation systems using n8n for operational efficiency.",
      "Led cross-platform mobile development using Flutter with Clean Architecture."
    ]
  },
  {
    company: "Builtinsoft",
    role: "Team Lead",
    period: "2021 - 2024",
    location: "Rahim Yar Khan",
    points: [
      "Led a team of 5 developers, delivering 10+ production mobile applications.",
      "Architected scalable Flutter applications using Clean Architecture and CI/CD pipelines.",
      "Acted as primary technical contact for clients, translating business requirements into solutions.",
      "Improved code quality through structured code reviews and process optimization."
    ]
  },
  {
    company: "Blueorbits",
    role: "Sr. Software Engineer",
    period: "2022 - 2024",
    location: "Remote",
    points: [
      "Developed and maintained production-grade Flutter applications with scalable architecture.",
      "Implemented complex UI flows and optimized performance across Android and iOS.",
      "Integrated Firebase and REST APIs for secure and efficient data handling."
    ]
  }
];

const SKILLS = {
  "Programming": ["Dart", "Swift UI", "Kotlin", "Javascript", "TypeScript", "C++"],
  "Frameworks": ["Flutter", "NestJS", "n8n", "Swift UI toolkit"],
  "Backend & APIs": ["Node.js", "NestJS", "RESTful APIs", "JWT", "RBAC", "Swagger", "n8n Automation"],
  "Databases": ["MongoDB", "PostgreSQL", "Supabase", "Firebase", "SQLite", "Hive"],
  "Architecture": ["Clean Architecture", "MVVM", "System Design"],
  "Tools": ["VS Code", "Xcode", "Android Studio", "Figma", "Postman", "Git", "Jira", "n8n Cloud"]
};

export default function App() {
  const [activeTab, setActiveTab] = useState("All");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass py-4 shadow-xs" : "py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter"
          >
            NUMAN<span className="text-zinc-400">.SHAKIR</span>
          </motion.div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-500">
            {["About", "Skills", "Experience", "Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-zinc-900 transition-colors">
                {item}
              </a>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <a
              href="mailto:numanshakir248@gmail.com"
              className="px-5 py-2 bg-zinc-900 text-white text-sm rounded-full hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-900/20"
            >
              Hire Me
            </a>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for new opportunities
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9]">
              Senior Full Stack <br />
              <span className="text-zinc-400 font-serif italic">Engineer.</span>
            </h1>
            <p className="text-xl text-zinc-500 max-w-lg mb-10 leading-relaxed">
              Crafting scalable production systems with 4+ years of expertise in Flutter, Node.js, and AI Automation. Led development for 100K+ users.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://linkedin.com/in/numan-shakir/" target="_blank" className="flex items-center gap-2 px-6 py-3 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-all font-medium">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href="https://github.com/numanshakir" target="_blank" className="flex items-center gap-2 px-6 py-3 border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-all font-medium">
                <Github size={18} /> GitHub
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-zinc-100 overflow-hidden relative group">
              <img
                src="https://picsum.photos/seed/numan/800/800"
                alt="Numan Shakir"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-zinc-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold">4+</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Years Exp</div>
            </div>
            <div className="absolute -top-6 -right-6 glass p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold">100K+</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Users Served</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
              <h2 className="text-sm font-mono text-zinc-500 uppercase tracking-[0.2em] mb-4">01 / About</h2>
              <h3 className="text-4xl font-serif italic">The Vision</h3>
            </div>
            <div className="md:col-span-2 space-y-8 text-lg text-zinc-400 leading-relaxed">
              <p>
                I am a Senior Full Stack Developer with a passion for designing and building end-to-end production systems. My expertise lies in architecting scalable REST APIs, implementing secure authentication systems, and crafting seamless mobile experiences.
              </p>
              <p>
                With a strong background in Clean Architecture and System Design, I've led development for applications across fintech, e-commerce, HR, and social domains. I also specialize in workflow automation using tools like n8n to drive operational efficiency.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <div className="text-white font-bold mb-1">Location</div>
                  <div className="text-sm">Multan, Pakistan (Open to Remote)</div>
                </div>
                <div>
                  <div className="text-white font-bold mb-1">Education</div>
                  <div className="text-sm">BS Computer Science (3.48/4.0)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-sm font-mono text-zinc-400 uppercase tracking-[0.2em] mb-4">02 / Expertise</h2>
            <h3 className="text-5xl font-bold tracking-tight">Technical Arsenal</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {Object.entries(SKILLS).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-900">
                    {category === "Programming" && <Terminal size={20} />}
                    {category === "Frameworks" && <Layers size={20} />}
                    {category === "Backend & APIs" && <Cpu size={20} />}
                    {category === "Databases" && <Database size={20} />}
                    {category === "Architecture" && <Workflow size={20} />}
                    {category === "Tools" && <Code2 size={20} />}
                  </div>
                  <h4 className="font-bold text-lg">{category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map(item => (
                    <span key={item} className="px-3 py-1.5 bg-zinc-50 border border-zinc-100 rounded-lg text-sm text-zinc-600 font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-sm font-mono text-zinc-400 uppercase tracking-[0.2em] mb-4">03 / Journey</h2>
            <h3 className="text-5xl font-bold tracking-tight">Professional Experience</h3>
          </div>
          <div className="space-y-6">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-xs hover:shadow-md transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h4 className="text-2xl font-bold group-hover:text-zinc-600 transition-colors">{exp.role}</h4>
                    <div className="text-zinc-500 font-medium flex items-center gap-2">
                      {exp.company} <span className="w-1 h-1 rounded-full bg-zinc-300" /> {exp.location}
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-zinc-100 rounded-full text-sm font-bold text-zinc-600 self-start">
                    {exp.period}
                  </div>
                </div>
                <ul className="space-y-3">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-zinc-600">
                      <ChevronRight size={18} className="shrink-0 text-zinc-400 mt-1" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-sm font-mono text-zinc-400 uppercase tracking-[0.2em] mb-4">04 / Portfolio</h2>
              <h3 className="text-5xl font-bold tracking-tight">Recent Projects</h3>
            </div>
            <div className="flex gap-4">
              {["All", "Mobile", "AI", "Backend"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === tab ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white rounded-3xl border border-zinc-100 overflow-hidden hover:border-zinc-300 transition-all flex flex-col"
              >
                <div className="aspect-video bg-zinc-100 relative overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/${project.title}/600/400`}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4">
                    <a
                      href={project.link}
                      target="_blank"
                      className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-zinc-900 shadow-lg hover:bg-white transition-colors"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{project.title}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  <a href={project.link} target="_blank" className="inline-flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all">
                    View Project <ChevronRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source Section */}
      <section className="py-24 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-mono text-zinc-400 uppercase tracking-[0.2em] mb-4">05 / Open Source</h2>
              <h3 className="text-5xl font-bold tracking-tight mb-8">Giving back to the <span className="font-serif italic text-zinc-400">community.</span></h3>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center shrink-0">
                    <Award className="text-zinc-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Flutter Plugin</h4>
                    <p className="text-zinc-500 text-sm mb-2">Published `flutter_image_clipboard` on pub.dev enabling cross-platform clipboard image support.</p>
                    <a href="https://pub.dev/packages/flutter_image_clipboard" target="_blank" className="text-sm font-bold underline underline-offset-4">View on Pub.dev</a>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center shrink-0">
                    <BookOpen className="text-zinc-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Flutter Clean Architecture</h4>
                    <p className="text-zinc-500 text-sm mb-2">Open-source monorepo starter using Clean Architecture, Riverpod, and Retrofit.</p>
                    <a href="https://github.com/Numanshakir/flutter_base_app" target="_blank" className="text-sm font-bold underline underline-offset-4">View on GitHub</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-zinc-900 rounded-[2rem] p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-6">Let's build something amazing together.</h4>
                <p className="text-zinc-400 mb-8 leading-relaxed">
                  Whether you have a project in mind or just want to chat about the latest in AI and Software Engineering, I'm always open to new connections.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Mail size={18} />
                    </div>
                    <span>numanshakir248@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <Phone size={18} />
                    </div>
                    <span>+92 309 9899248</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <MapPin size={18} />
                    </div>
                    <span>Multan, Pakistan</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-sm font-mono text-zinc-400 uppercase tracking-[0.2em] mb-4">06 / Contact</h2>
          <h3 className="text-6xl font-bold tracking-tight mb-12">Get in touch.</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="mailto:numanshakir248@gmail.com"
              className="p-8 rounded-3xl border border-zinc-100 hover:border-zinc-900 transition-all group text-left"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center mb-6 group-hover:bg-zinc-900 group-hover:text-white transition-all">
                <Send size={24} />
              </div>
              <div className="text-sm text-zinc-400 font-bold uppercase tracking-widest mb-1">Email Me</div>
              <div className="text-xl font-bold">numanshakir248@gmail.com</div>
            </a>
            <a
              href="https://linkedin.com/in/numan-shakir/"
              target="_blank"
              className="p-8 rounded-3xl border border-zinc-100 hover:border-zinc-900 transition-all group text-left"
            >
              <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center mb-6 group-hover:bg-zinc-900 group-hover:text-white transition-all">
                <Linkedin size={24} />
              </div>
              <div className="text-sm text-zinc-400 font-bold uppercase tracking-widest mb-1">Message Me</div>
              <div className="text-xl font-bold">LinkedIn Profile</div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-sm text-zinc-400 font-medium">
            © {new Date().getFullYear()} Numan Shakir. Built with React & Tailwind.
          </div>
          <div className="flex gap-6">
            <a href="https://github.com/numanshakir" target="_blank" className="text-zinc-400 hover:text-zinc-900 transition-colors">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/numan-shakir/" target="_blank" className="text-zinc-400 hover:text-zinc-900 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:numanshakir248@gmail.com" className="text-zinc-400 hover:text-zinc-900 transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
