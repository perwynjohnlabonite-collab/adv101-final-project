import React, { useState, useEffect } from 'react';
import {
  Terminal,
  Gamepad2,
  BookOpen,
  Code2,
  Wrench,
  Sparkles,
  MapPin,
  Briefcase,
  FileText,
  Printer,
  X,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Send,
  CheckCircle2,
  Menu,
  Cpu,
  Layers,
  Compass,
  GraduationCap,
  Target,
  Zap,
  Clock
} from 'lucide-react';

// ============================================================================
// STATIC PORTFOLIO DATA
// Easily editable for future updates (links, new projects, skills, etc.)
// ============================================================================

const PROFILE = {
  fullName: 'Perwyn John Labonite',
  nickname: 'Golden',
  title: 'IT Student • Game Developer • Website Creator',
  school: 'Holy Cross College of Davao',
  location: 'Davao City, PH',
  tagline:
    "I'm Perwyn John Labonite (Golden) — a lore enthusiast dreaming of bringing original worlds to life through games.",
  summary:
    'IT student at Holy Cross College of Davao with a deep passion for brainstorming game concepts, crafting rich lore, and researching mechanics and narratives. Driven by the goal of creating a widely loved, popular game. Naturally adaptable across programming languages and eager to learn new tools.',
  availability: [
    'Open for Internships',
    'Open for Game Dev',
    'Open for Lore Ideas',
  ],
  socials: [
    {
      name: 'GitHub',
      handle: 'Coming Soon',
      status: 'Link Pending',
      url: null,
      icon: Github,
    },
    {
      name: 'LinkedIn',
      handle: 'Coming Soon',
      status: 'Link Pending',
      url: null,
      icon: Linkedin,
    },
    {
      name: 'Professional Email',
      handle: 'Available via Form',
      status: 'Direct Pitch Ready',
      url: null,
      icon: Mail,
    },
  ],
};

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: 'Education',
    title: 'Holy Cross College of Davao',
    detail: 'Information Technology (IT) Student',
  },
  {
    icon: BookOpen,
    label: 'Core Focus',
    title: 'Game Ideation & Lore',
    detail: 'World-building, narrative research & mechanics',
  },
  {
    icon: Target,
    label: 'Ambition',
    title: 'Popular Original Game',
    detail: 'Bringing original worlds & stories to players',
  },
  {
    icon: Zap,
    label: 'Key Trait',
    title: 'Language Adaptable',
    detail: 'Quick to pick up new coding languages & tools',
  },
];

const SKILLS = [
  // Programming Languages
  {
    name: 'HTML',
    category: 'Languages',
    level: 'Basic',
    description: 'Structuring web layouts and foundational website creation.',
  },
  {
    name: 'Java',
    category: 'Languages',
    level: 'Basic',
    description: 'Object-oriented fundamentals and core programming logic.',
  },
  {
    name: 'Python',
    category: 'Languages',
    level: 'Basic',
    description: 'Scripting basics, logic prototyping, and readable syntax.',
  },
  {
    name: 'C',
    category: 'Languages',
    level: 'Basic',
    description: 'Foundational procedural programming and memory concepts.',
  },
  {
    name: 'C++',
    category: 'Languages',
    level: 'Foundational',
    description: 'Exposure to game-relevant syntax and source code reading.',
  },
  {
    name: 'C#',
    category: 'Languages',
    level: 'Foundational',
    description: 'Familiarity with C# structures used in game scripting & modding.',
  },
  // Tools & Modding
  {
    name: 'Microsoft Applications',
    category: 'Tools & Modding',
    level: 'Fundamentals',
    description: 'Documentation, lore bibles, spreadsheets, and presentations.',
  },
  {
    name: 'Visual Studio Code',
    category: 'Tools & Modding',
    level: 'Active Tool',
    description: 'Code editing, project navigation, and script adjustments.',
  },
  {
    name: 'Third-Party Software Integration',
    category: 'Tools & Modding',
    level: 'Practical',
    description: 'Configuring external utilities, mod loaders, and dev tools.',
  },
  {
    name: 'Game Modding & Source Editing',
    category: 'Tools & Modding',
    level: 'Hands-On',
    description: 'Assembling modpacks and tweaking unit source code directly.',
  },
  // Creative & Game Dev
  {
    name: 'World-Building & Lore Design',
    category: 'Creative',
    level: 'Specialty',
    description: 'Crafting cohesive universes, mysteries, factions, and timelines.',
  },
  {
    name: 'Game Concept Ideation',
    category: 'Creative',
    level: 'Specialty',
    description: 'Designing core loops, progression hooks, and player experiences.',
  },
  {
    name: 'Research & Narrative Design',
    category: 'Creative',
    level: 'Core Skill',
    description: 'Studying game mechanics, storytelling pacing, and lore depth.',
  },
];

const PROJECTS = [
  {
    id: 'lexian-express',
    featured: true,
    title: 'Lexian Express',
    badge: 'Alpha Version • Visual Novel',
    shortDescription:
      'A visual novel game about progressing through a mysterious, unknown world while grappling with amnesia. Focuses on atmospheric storytelling, uncovering fragmented memories, and rich original lore.',
    tags: ['Visual Novel', 'Narrative Design', 'Lore Building', 'Alpha Build'],
    role: 'Creator, Lore Architect & Developer',
    status: 'In Development (Alpha)',
    overview:
      'Lexian Express is an original narrative-driven visual novel set in an unfamiliar, enigmatic world. Players awaken with amnesia and must piece together their identity and the truth behind the world around them through choices, dialogue, and exploration.',
    highlights: [
      'Original universe, character concepts, and branching mystery lore.',
      'Focus on atmospheric progression and fragmented memory storytelling.',
      'Playable alpha-stage prototype establishing the core narrative tone.',
    ],
    repoStatus: 'GitHub Repository & Live Demo — Coming Soon',
  },
  {
    id: 'custom-modpack',
    featured: false,
    title: 'Custom Game Modpack',
    badge: 'Game Modding',
    shortDescription:
      'Designed and assembled a custom modpack for an existing game, integrating third-party tools and modifications to expand gameplay depth and player experience.',
    tags: ['Modding', 'Third-Party Software', 'Compatibility Testing'],
    role: 'Modpack Curator & Integrator',
    status: 'Completed / Iterative',
    overview:
      'Curated, configured, and tested a cohesive custom modpack by combining multiple community modifications and third-party utilities into a stable, enhanced gameplay experience.',
    highlights: [
      'Resolved compatibility conflicts across multiple third-party mods.',
      'Balanced progression and mechanics for a unified player experience.',
      'Hands-on experience with mod loaders, config files, and troubleshooting.',
    ],
    repoStatus: 'Documentation & Modlist — Coming Soon',
  },
  {
    id: 'unit-source-adjustments',
    featured: false,
    title: 'Unit Source Code Adjustments',
    badge: 'Source Code Modification',
    shortDescription:
      'Analyzed and modified the underlying source code of in-game units to adjust behaviors, attributes, and balance mechanics directly.',
    tags: ['Source Code Tweaking', 'C++ / C#', 'Game Mechanics'],
    role: 'Gameplay & Source Tweaker',
    status: 'Experimental / Ongoing',
    overview:
      'Dived directly into game unit source files to study how attributes, stats, and behaviors are implemented, then applied targeted code adjustments to fine-tune combat feel and unit balance.',
    highlights: [
      'Read and navigated existing game source code structures.',
      'Modified unit parameters, stats, and behavioral logic directly.',
      'Tested iterative balance changes to observe mechanical impact in-game.',
    ],
    repoStatus: 'Code Snippets & Changelog — Coming Soon',
  },
];

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<(typeof PROJECTS)[number] | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hudTab, setHudTab] = useState('status');

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Internship Opportunity',
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filtered skills
  const filteredSkills =
    skillFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === skillFilter);

  // Contact form submission
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Please fill in your name, email, and message before sending.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setToastMessage(
      `Transmission received, ${formData.name.trim()}! Golden will review your ${formData.topic.toLowerCase()} soon.`
    );
    setFormData({
      name: '',
      email: '',
      topic: 'Internship Opportunity',
      message: '',
    });

    setTimeout(() => {
      setToastMessage('');
    }, 5500);
  };

  // Print resume handler
  const handlePrintResume = () => {
    try {
      window.print();
    } catch (err) {
      console.error('Print failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-cyan-400/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Custom Styles for subtle grid, starfield aura, and clean print layout */}
      <style>{`
        .bg-cyber-grid {
          background-image: 
            linear-gradient(to right, rgba(34, 211, 238, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(250, 204, 21, 0.04) 1px, transparent 1px);
          background-size: 44px 44px;
        }
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-resume, #printable-resume * {
            visibility: visible;
          }
          #printable-resume {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: #ffffff !important;
            color: #0f172a !important;
            padding: 24px !important;
            border: none !important;
            box-shadow: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Ambient Background Layers */}
      <div className="fixed inset-0 bg-cyber-grid pointer-events-none z-0" />
      <div className="fixed top-[-10%] left-[-10%] w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[380px] h-[380px] bg-yellow-400/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* ====================================================================
          STICKY NAVIGATION BAR
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#07090e]/85 backdrop-blur-md border-b border-yellow-400/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0d111a] border border-yellow-400/80 flex items-center justify-center shadow-[0_0_12px_rgba(250,204,21,0.2)] group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.35)] transition-all">
              <Gamepad2 className="w-5 h-5 text-yellow-400 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-bold tracking-wider text-white uppercase">
                Golden<span className="text-cyan-400">.dev</span>
              </span>
              <span className="block text-[10px] tracking-widest text-yellow-400/80 uppercase">
                Lore & Game Dev
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.15)]'
                      : 'text-slate-300 hover:text-yellow-300 hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Resume Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0d111a] border border-yellow-400/80 text-yellow-300 text-sm font-semibold hover:bg-cyan-500/15 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_16px_rgba(34,211,238,0.25)] transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>View Dossier</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg bg-[#0d111a] border border-yellow-400/70 text-yellow-300 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0d111a] border-b border-yellow-400/60 px-4 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/50'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setResumeOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-yellow-400/10 border border-yellow-400/80 text-yellow-300 text-sm font-semibold mt-2"
            >
              <FileText className="w-4 h-4" />
              <span>View Dossier / Resume</span>
            </button>
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN CONTENT
      ==================================================================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* ------------------------------------------------------------------
            1. HERO & INTRO SECTION
        ------------------------------------------------------------------ */}
        <section
          id="home"
          className="pt-12 pb-20 md:pt-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
        >
          {/* Left Column: Intro Copy */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#0d111a] border border-yellow-400/70 text-yellow-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 border border-cyan-400/60 text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Open for Internships
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#0d111a] border border-yellow-400/60 text-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                Open for Game Dev & Lore Ideas
              </span>
            </div>

            {/* Headline & Golden Alias */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-400/10 border border-yellow-400/80 text-yellow-300 text-xs sm:text-sm font-mono tracking-wide">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>aka &quot;{PROFILE.nickname}&quot;</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                {PROFILE.fullName}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-cyan-400 tracking-wide">
                {PROFILE.title}
              </p>
            </div>

            {/* Short Tagline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed border-l-2 border-yellow-400 pl-4">
              {PROFILE.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm sm:text-base border-2 border-yellow-400 shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:bg-cyan-400 hover:shadow-[0_0_26px_rgba(34,211,238,0.55)] transition-all"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>Explore Projects</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0d111a] text-yellow-300 font-semibold text-sm sm:text-base border border-yellow-400/80 hover:border-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
              >
                <FileText className="w-5 h-5" />
                <span>View Built-in Resume</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Developer Profile / Lore Card HUD */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0d111a]/95 border border-yellow-400/80 shadow-[0_0_30px_rgba(250,204,21,0.12)] overflow-hidden">
              {/* HUD Header Bar */}
              <div className="px-4 py-3 bg-[#07090e] border-b border-yellow-400/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span className="text-xs font-mono text-cyan-300 tracking-wider uppercase ml-1">
                    HUD // GOLDEN_PROFILE.EXE
                  </span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/40">
                  ONLINE
                </span>
              </div>

              {/* Interactive HUD Tabs */}
              <div className="grid grid-cols-2 border-b border-yellow-400/30 bg-[#0a0e17] text-xs font-mono">
                <button
                  onClick={() => setHudTab('status')}
                  className={`py-2.5 transition-colors ${
                    hudTab === 'status'
                      ? 'text-cyan-300 bg-cyan-500/10 border-b-2 border-cyan-400'
                      : 'text-slate-400 hover:text-yellow-300'
                  }`}
                >
                  [01] DEV_STATS
                </button>
                <button
                  onClick={() => setHudTab('lore')}
                  className={`py-2.5 transition-colors ${
                    hudTab === 'lore'
                      ? 'text-cyan-300 bg-cyan-500/10 border-b-2 border-cyan-400'
                      : 'text-slate-400 hover:text-yellow-300'
                  }`}
                >
                  [02] LORE_LOG
                </button>
              </div>

              {/* HUD Body */}
              <div className="p-5 space-y-4 font-mono text-sm">
                {hudTab === 'status' ? (
                  <>
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-800">
                        <span className="text-slate-400 text-xs uppercase">Callsign</span>
                        <span className="text-yellow-300 font-bold text-right">
                          &quot;Golden&quot;
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-800">
                        <span className="text-slate-400 text-xs uppercase">Academy</span>
                        <span className="text-slate-100 text-right text-xs sm:text-sm">
                          Holy Cross College of Davao
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-800">
                        <span className="text-slate-400 text-xs uppercase">Specialty</span>
                        <span className="text-cyan-300 text-right text-xs sm:text-sm">
                          World-Building &amp; Modding
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-800">
                        <span className="text-slate-400 text-xs uppercase">Current Quest</span>
                        <span className="text-yellow-300 text-right text-xs sm:text-sm">
                          Lexian Express (Alpha)
                        </span>
                      </div>
                    </div>

                    {/* Adaptability Meter */}
                    <div className="p-3.5 rounded-xl bg-[#07090e] border border-cyan-400/40 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-cyan-300 flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5" />
                          Adaptable to Coding Languages
                        </span>
                        <span className="text-yellow-300 font-bold">HIGH</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full w-[90%] bg-gradient-to-r from-yellow-400 to-cyan-400 rounded-full" />
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Comfortable picking up new languages, modding tools, and engines as needed.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="space-y-3 text-xs leading-relaxed">
                    <p className="text-cyan-300">&gt; ACCESSING CREATOR_MANIFESTO...</p>
                    <p className="text-slate-300">
                      Every great game starts with a compelling world. I spend my time researching
                      mechanics, drafting lore bibles, and experimenting with code to turn original
                      ideas into playable experiences.
                    </p>
                    <div className="p-3 rounded-lg bg-[#07090e] border border-yellow-400/40 text-yellow-200/90">
                      <span className="text-cyan-400 font-bold">PRIMARY GOAL:</span> Create a
                      popular, memorable game born from original lore.
                    </div>
                    <p className="text-slate-400">
                      &gt; STATUS: Ready for internships, game dev teams, and collaborative
                      world-building.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            2. ABOUT ME SECTION
        ------------------------------------------------------------------ */}
        <section id="about" className="py-16 md:py-24 border-t border-yellow-400/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                01 // Profile &amp; Background
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
                About <span className="text-yellow-400">Me</span>
              </h2>
            </div>
            <button
              onClick={() => setResumeOpen(true)}
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-400/70 text-cyan-300 text-sm font-medium hover:bg-cyan-500/20 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Open Printable Resume</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Summary Card */}
            <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#0d111a] border border-yellow-400/75 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-mono">
                  <Compass className="w-4 h-4" />
                  <span>THE ARCHITECT BEHIND THE LORE</span>
                </div>
                <p className="text-slate-300 leading-relaxed text-base">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                {PROFILE.availability.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-md text-xs font-medium bg-[#07090e] border border-cyan-400/40 text-cyan-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* 4 Key Highlight Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-5 rounded-2xl bg-[#0d111a] border border-yellow-400/65 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#07090e] border border-yellow-400/70 flex items-center justify-center mb-4 group-hover:border-cyan-400 transition-colors">
                      <Icon className="w-5 h-5 text-yellow-400 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                      {item.label}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            3. SKILLS & TOOLS SECTION
        ------------------------------------------------------------------ */}
        <section id="skills" className="py-16 md:py-24 border-t border-yellow-400/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                02 // Arsenal &amp; Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
                Skills &amp; <span className="text-yellow-400">Tools</span>
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Languages', 'Tools & Modding', 'Creative'].map((tab) => {
                const active = skillFilter === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setSkillFilter(tab)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all border ${
                      active
                        ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.2)]'
                        : 'bg-[#0d111a] text-slate-300 border-yellow-400/50 hover:border-yellow-400 hover:text-yellow-300'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Adaptability Banner */}
          <div className="mb-8 p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-yellow-400 shrink-0" />
              <p className="text-sm text-slate-200">
                <strong className="text-cyan-300">Adaptable to New Coding Languages:</strong>{' '}
                Strong foundational grasp across multiple languages with the curiosity and
                flexibility to learn any stack or game engine required.
              </p>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="p-5 rounded-xl bg-[#0d111a] border border-yellow-400/65 hover:border-cyan-400 hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(34,211,238,0.16)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      {skill.category === 'Languages' && (
                        <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      )}
                      {skill.category === 'Tools & Modding' && (
                        <Wrench className="w-4 h-4 text-yellow-400 shrink-0" />
                      )}
                      {skill.category === 'Creative' && (
                        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                      )}
                      <span>{skill.name}</span>
                    </h3>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#07090e] border border-yellow-400/60 text-yellow-300">
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>CATEGORY</span>
                  <span className="text-cyan-400/90">{skill.category}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------------
            4. PROJECT SHOWCASE SECTION
        ------------------------------------------------------------------ */}
        <section id="projects" className="py-16 md:py-24 border-t border-yellow-400/20">
          <div className="mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              03 // Featured Works &amp; Experiments
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
              Project <span className="text-yellow-400">Showcase</span>
            </h2>
            <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
              Click any project card to open its full dossier, lore notes, and development details.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`group cursor-pointer rounded-2xl bg-[#0d111a] border p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  project.featured
                    ? 'border-yellow-400 shadow-[0_0_24px_rgba(250,204,21,0.14)] hover:border-cyan-400 hover:shadow-[0_0_28px_rgba(34,211,238,0.25)]'
                    : 'border-yellow-400/70 hover:border-cyan-400 hover:shadow-[0_0_24px_rgba(34,211,238,0.2)]'
                }`}
              >
                <div>
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 border border-cyan-400/50 text-cyan-300">
                      {project.badge}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-yellow-400 text-slate-950">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tags & Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-800 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs bg-[#07090e] border border-yellow-400/45 text-yellow-200/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:text-yellow-300 transition-colors">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4" />
                      Read Details &amp; Lore
                    </span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------------
            5. CONTACT & COLLABORATION SECTION
        ------------------------------------------------------------------ */}
        <section id="contact" className="py-16 md:py-24 border-t border-yellow-400/20">
          <div className="mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              04 // Connect &amp; Collaborate
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
              Get In <span className="text-yellow-400">Touch</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Info & Socials */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-[#0d111a] border border-yellow-400/75 space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Let&apos;s Build Something Memorable
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Based in <span className="text-cyan-300 font-medium">Davao City</span>. I&apos;m
                    actively open to IT internships, indie game development collaborations, and
                    brainstorming original lore or story concepts.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <MapPin className="w-4 h-4 text-yellow-400 shrink-0" />
                    <span>Davao City, Philippines</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <Briefcase className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Open for Internships, Game Dev &amp; Lore Ideas</span>
                  </div>
                </div>
              </div>

              {/* Social Placeholder Badges */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Direct Channels
                </h4>
                {PROFILE.socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <div
                      key={social.name}
                      className="p-4 rounded-xl bg-[#0d111a] border border-yellow-400/55 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#07090e] border border-cyan-400/50 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{social.name}</p>
                          <p className="text-xs text-slate-400">{social.handle}</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-yellow-400/10 border border-yellow-400/50 text-yellow-300">
                        {social.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                className="p-6 sm:p-8 rounded-2xl bg-[#0d111a] border border-yellow-400/80 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Send a Message / Pitch a Lore Idea
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Reach out for internships, game dev teams, or creative collaborations.
                    </p>
                  </div>
                  <Send className="w-5 h-5 text-cyan-400 hidden sm:block" />
                </div>

                {formError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-400/60 text-red-300 text-xs">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Alex Rivera"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#07090e] border border-yellow-400/50 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#07090e] border border-yellow-400/50 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                    Topic
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#07090e] border border-yellow-400/50 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition-all"
                  >
                    <option value="Internship Opportunity">Internship Opportunity</option>
                    <option value="Game Development Collaboration">
                      Game Development Collaboration
                    </option>
                    <option value="Lore & Story Idea Pitch">Lore &amp; Story Idea Pitch</option>
                    <option value="Website Creation / General Inquiry">
                      Website Creation / General Inquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your internship details, game concept, or lore idea..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#07090e] border border-yellow-400/50 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm border-2 border-yellow-400 shadow-[0_0_18px_rgba(6,182,212,0.3)] hover:bg-cyan-400 hover:shadow-[0_0_24px_rgba(34,211,238,0.5)] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Message</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          6. FOOTER
      ==================================================================== */}
      <footer className="relative z-10 bg-[#05070b] border-t-2 border-yellow-400/80 py-8 mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-slate-300 text-center sm:text-left">
            © 2026 <span className="text-yellow-300 font-semibold">Perwyn John Labonite</span>{' '}
            (<span className="text-cyan-400">Golden</span>) • Built with React
          </p>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span>Davao City, PH</span>
            <span className="text-yellow-400">•</span>
            <button
              onClick={() => scrollToSection('home')}
              className="text-cyan-400 hover:text-yellow-300 transition-colors"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          CONFIRMATION TOAST NOTIFICATION
      ==================================================================== */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-4 rounded-xl bg-[#0d111a] border-2 border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.35)] flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
          <p className="text-sm text-slate-100 leading-snug">{toastMessage}</p>
          <button
            onClick={() => setToastMessage('')}
            className="text-slate-400 hover:text-white"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ====================================================================
          PROJECT DETAIL / LORE MODAL
      ==================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0d111a] border-2 border-yellow-400 shadow-[0_0_40px_rgba(34,211,238,0.2)] p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 border border-cyan-400/50 text-cyan-300 mb-2">
                  {selectedProject.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg bg-[#07090e] border border-yellow-400/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
                aria-label="Close project modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Role & Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#07090e] border border-slate-800">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">
                  Role
                </span>
                <span className="text-sm font-semibold text-yellow-300">
                  {selectedProject.role}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#07090e] border border-slate-800">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">
                  Build Status
                </span>
                <span className="text-sm font-semibold text-cyan-300">
                  {selectedProject.status}
                </span>
              </div>
            </div>

            {/* Overview */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Project Overview &amp; Lore
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedProject.overview}
              </p>
            </div>

            {/* Key Takeaways */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Key Highlights
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md text-xs bg-[#07090e] border border-yellow-400/50 text-yellow-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Links Coming Soon Note */}
            <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/50 flex items-center gap-3 text-xs sm:text-sm text-cyan-200">
              <Clock className="w-5 h-5 text-yellow-400 shrink-0" />
              <span>{selectedProject.repoStatus}</span>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          INTERACTIVE PRINTABLE RESUME / DOSSIER MODAL
      ==================================================================== */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0d111a] border-2 border-yellow-400 shadow-[0_0_40px_rgba(250,204,21,0.18)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Action Bar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-10 px-6 py-4 bg-[#07090e] border-b border-yellow-400/50 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <span className="font-mono text-sm font-bold text-white">
                  GOLDEN_RESUME_DOSSIER.PDF
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintResume}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs sm:text-sm border border-yellow-400 hover:bg-cyan-400 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  onClick={() => setResumeOpen(false)}
                  className="p-2 rounded-lg bg-[#0d111a] border border-yellow-400/60 text-slate-300 hover:text-cyan-300"
                  aria-label="Close resume modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Resume Content */}
            <div id="printable-resume" className="p-6 sm:p-10 space-y-6 text-slate-200">
              {/* Header */}
              <div className="border-b-2 border-yellow-400/70 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-extrabold text-white">
                    {PROFILE.fullName}
                  </h2>
                  <p className="text-cyan-400 font-semibold mt-1">
                    {PROFILE.title} • aka &quot;{PROFILE.nickname}&quot;
                  </p>
                </div>
                <div className="text-xs sm:text-sm text-slate-300 sm:text-right space-y-1">
                  <p>{PROFILE.location}</p>
                  <p>{PROFILE.school}</p>
                  <p className="text-yellow-300 font-medium">
                    Open for Internships &amp; Game Dev
                  </p>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-yellow-400 mb-2">
                  Professional Summary
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">{PROFILE.summary}</p>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-yellow-400 mb-2">
                  Education
                </h3>
                <div className="p-4 rounded-xl bg-[#07090e] border border-slate-800">
                  <p className="font-bold text-white">Holy Cross College of Davao</p>
                  <p className="text-sm text-cyan-300">
                    Information Technology (IT) Student — Davao City, Philippines
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-yellow-400 mb-2">
                  Technical &amp; Creative Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-[#07090e] border border-slate-800">
                    <p className="font-bold text-cyan-300 mb-1.5">Languages</p>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      HTML (Basic), Java (Basic), Python (Basic), C (Basic), C++ (Foundational),
                      C# (Foundational). Adaptable to new coding languages.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#07090e] border border-slate-800">
                    <p className="font-bold text-cyan-300 mb-1.5">Tools &amp; Modding</p>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      Microsoft Applications (Fundamentals), Visual Studio Code, Third-Party
                      Software Integration, Game Modding &amp; Source Code Editing.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#07090e] border border-slate-800">
                    <p className="font-bold text-cyan-300 mb-1.5">Creative &amp; Game Dev</p>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      World-Building &amp; Lore Design, Game Concept Ideation, Narrative &amp;
                      Mechanics Research.
                    </p>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-yellow-400 mb-2">
                  Selected Projects
                </h3>
                <div className="space-y-3">
                  {PROJECTS.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-4 rounded-xl bg-[#07090e] border border-slate-800"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-bold text-white">{proj.title}</p>
                        <span className="text-xs font-mono text-cyan-300">{proj.badge}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                        {proj.shortDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}