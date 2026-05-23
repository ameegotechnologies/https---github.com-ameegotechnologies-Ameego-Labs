import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Lenis from "lenis";
import awardImage from "./public/award1.jpg";
import logoImage from "./public/logo.jpeg";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type CSSVars = CSSProperties & Record<string, string>;

type Service = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  position: { x: string; y: string };
  gradient: string;
  systems: string[];
  metrics: string;
};

type Project = {
  id: string;
  title: string;
  type: string;
  intro: string;
  impact: string;
  palette: string;
  pillars: string[];
};

type Step = {
  label: string;
  title: string;
  copy: string;
};

const services: Service[] = [
  {
    id: "ai",
    title: "AI Automation",
    eyebrow: "Cognitive systems",
    description: "Agents, copilots, retrieval systems, and AI operating loops that turn repetitive work into orchestrated intelligence.",
    position: { x: "18%", y: "26%" },
    gradient: "from-cyan-300 via-blue-500 to-violet-500",
    systems: ["LLM workflows", "Private knowledge", "Autonomous ops"],
    metrics: "18k+ tasks removed monthly",
  },
  {
    id: "saas",
    title: "SaaS Development",
    eyebrow: "Product engines",
    description: "Premium SaaS platforms engineered for fast iteration, resilient scale, and investor-grade product polish.",
    position: { x: "74%", y: "24%" },
    gradient: "from-violet-300 via-fuchsia-500 to-cyan-300",
    systems: ["Multi-tenant apps", "Design systems", "Billing logic"],
    metrics: "7 week MVP launch cycles",
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    eyebrow: "Infrastructure gravity",
    description: "Cloud architecture, server engineering, deployments, observability, and security pipelines tuned for uptime.",
    position: { x: "84%", y: "58%" },
    gradient: "from-sky-300 via-cyan-400 to-slate-200",
    systems: ["Kubernetes", "CI/CD", "Observability"],
    metrics: "99.99% launch reliability",
  },
  {
    id: "apps",
    title: "Web & Mobile Apps",
    eyebrow: "Experience craft",
    description: "High-performance web and mobile interfaces with cinematic interaction, conversion strategy, and native fluidity.",
    position: { x: "16%", y: "64%" },
    gradient: "from-blue-300 via-indigo-500 to-purple-500",
    systems: ["React", "React Native", "Motion UI"],
    metrics: "38% higher flow completion",
  },
  {
    id: "growth",
    title: "Branding & Growth",
    eyebrow: "Market signal",
    description: "Identity systems, landing experiences, funnels, and analytics loops that make premium products feel inevitable.",
    position: { x: "50%", y: "82%" },
    gradient: "from-slate-100 via-cyan-300 to-blue-500",
    systems: ["Positioning", "Funnels", "Analytics"],
    metrics: "2.7x average pipeline lift",
  },
];

const projects: Project[] = [
  {
    id: "orion",
    title: "Orion AI Command",
    type: "AI operations cockpit",
    intro: "A private AI command layer for executive teams that routes decisions, documents, and live business context into one neural workspace.",
    impact: "Reduced internal response loops from 26 hours to 11 minutes.",
    palette: "from-cyan-300 via-blue-500 to-indigo-700",
    pillars: ["Agent orchestration", "Permissioned retrieval", "Live workflow triggers"],
  },
  {
    id: "atlas",
    title: "Atlas Cloud Fabric",
    type: "DevOps infrastructure system",
    intro: "A resilient deployment fabric for a venture-backed SaaS company with self-healing pipelines, cost intelligence, and observability.",
    impact: "Scaled from launch to global traffic without a midnight firefight.",
    palette: "from-violet-300 via-fuchsia-500 to-cyan-300",
    pillars: ["Zero-downtime deploys", "Cluster automation", "Incident telemetry"],
  },
  {
    id: "nova",
    title: "Nova Commerce Engine",
    type: "SaaS product build",
    intro: "A premium commerce operating system connecting inventory, customer data, automation, and campaign intelligence.",
    impact: "Created a 34% lift in repeat purchase workflows within 60 days.",
    palette: "from-blue-200 via-sky-400 to-purple-600",
    pillars: ["Modular SaaS", "Automation logic", "Revenue analytics"],
  },
];

const automationSteps: Step[] = [
  {
    label: "01",
    title: "Observe",
    copy: "We map where decisions, documents, customers, APIs, and people currently collide.",
  },
  {
    label: "02",
    title: "Reason",
    copy: "A private knowledge system gives AI the right context, guardrails, and escalation logic.",
  },
  {
    label: "03",
    title: "Act",
    copy: "Automations execute across CRMs, dashboards, inboxes, cloud systems, and internal tools.",
  },
  {
    label: "04",
    title: "Evolve",
    copy: "Telemetry turns every workflow into a feedback loop that gets faster and cleaner over time.",
  },
];

const productSteps: Step[] = [
  {
    label: "Blueprint",
    title: "Strategy compressed into architecture",
    copy: "We translate market ambition into product maps, data models, release paths, and interface direction.",
  },
  {
    label: "Prototype",
    title: "Interfaces that feel real before they are shipped",
    copy: "Motion prototypes, clickable systems, and technical spikes validate the experience before full build.",
  },
  {
    label: "Scale",
    title: "Engineering velocity without product entropy",
    copy: "Design systems, test paths, component libraries, and cloud foundations keep the product moving.",
  },
];

const testimonials = [
  {
    quote: "Ameego Labs gave our product the feeling of a category leader before our competitors even understood the shift.",
    name: "Maya Chen",
    title: "Founder, Vertex Systems",
  },
  {
    quote: "They did not just build infrastructure. They designed operational confidence into the company.",
    name: "Jon Bell",
    title: "CTO, Northstar Cloud",
  },
  {
    quote: "The AI automation layer removed weeks of manual work and made our team feel ten times larger.",
    name: "Amara Singh",
    title: "COO, Luma Health",
  },
];

const luxuryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 38, filter: "blur(16px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: luxuryEase } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
};

let lenisInstance: Lenis | null = null;

function useLenisSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 0.85,
    });
    lenisInstance = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

function useScrollLock() {
  useEffect(() => {
    lenisInstance?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenisInstance?.start();
    };
  }, []);
}

function useMousePosition() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      setMouse({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", move, { passive: true });
    setMouse({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return mouse;
}

function dismissPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  preloader.classList.add("preloader-done");
  setTimeout(() => preloader.remove(), 900);
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      </Routes>
    </BrowserRouter>
  );
}

function MainApp() {
  useLenisSmoothScroll();
  const mouse = useMousePosition();

  useEffect(() => {
    // Always dismiss after 3s — guaranteed, no race conditions
    const timer = setTimeout(dismissPreloader, 3000);
    return () => clearTimeout(timer);
  }, []);
  const rootStyle = {
    "--mouse-x": `${mouse.x}px`,
    "--mouse-y": `${mouse.y}px`,
  } as CSSVars;

  return (
    <main style={rootStyle} className="relative overflow-x-hidden bg-[#02030a] text-white selection:bg-cyan-300 selection:text-[#02030a]">
      <DreamscapeBackground />
      <CustomCursor />
      <StickyNav />
      <Hero />
      <About />
      <RecognitionUSP />
      <ServiceUniverse />
      <ProjectsShowcase />
      <WhyTeamsChooseAmeego />
      <AutomationSystems />
      <DevOpsInfrastructure />
      <SaasEngineering />
      <WorkflowShowcase />
      <Metrics />
      <Testimonials />
      <FutureVision />
      <ContactExperience />
    </main>
  );
}

function DreamscapeBackground() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(59,130,246,0.32),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(168,85,247,0.2),transparent_28%),linear-gradient(180deg,#02030a_0%,#050713_46%,#03020a_100%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.18] [background-image:linear-gradient(rgba(125,211,252,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.18)_1px,transparent_1px)] [background-size:82px_82px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(700px_circle_at_var(--mouse-x)_var(--mouse-y),rgba(34,211,238,0.17),transparent_42%)] transition-opacity duration-700" />
      <ParticleField />
      <div className="grain-overlay pointer-events-none fixed inset-0 z-[2]" />
    </>
  );
}

function ParticleField() {
  const particles = useMemo(
    () =>
      Array.from({ length: 84 }, (_, index) => ({
        x: (index * 37) % 100,
        y: (index * 61) % 100,
        delay: (index % 17) * -0.7,
        duration: 12 + (index % 9),
        opacity: 0.18 + (index % 5) * 0.08,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {particles.map((particle, index) => {
        const style = {
          left: `${particle.x}%`,
          top: `${particle.y}%`,
          animationDelay: `${particle.delay}s`,
          animationDuration: `${particle.duration}s`,
          opacity: particle.opacity,
        } as CSSProperties;

        return <span key={index} style={style} className="particle-dot absolute h-px w-px rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.95)]" />;
      })}
    </div>
  );
}

function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 34, mass: 0.7 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 34, mass: 0.7 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const move = (event: PointerEvent) => {
      cursorX.set(event.clientX - 18);
      cursorY.set(event.clientY - 18);
    };

    const over = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a, button, input, textarea, [data-cursor]") !== null) {
        setActive(true);
      }
    };

    const out = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a, button, input, textarea, [data-cursor]") !== null) {
        setActive(false);
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerout", out, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerout", out);
    };
  }, [cursorX, cursorY, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[100] hidden h-9 w-9 rounded-full border border-cyan-200/70 mix-blend-screen md:block"
      style={{ x: springX, y: springY }}
      animate={{ scale: active ? 2.25 : 1, opacity: active ? 0.5 : 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <span className="absolute inset-1 rounded-full bg-cyan-300/10 blur-sm" />
    </motion.div>
  );
}

function StickyNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Systems", href: "#services" },
    { label: "Work", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: luxuryEase }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled || menuOpen
            ? "border-b border-white/[0.06] bg-[#02030a]/90 shadow-[0_4px_32px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#top" className="group flex items-center gap-3" aria-label="Ameego Labs home" onClick={() => setMenuOpen(false)}>
            <BrandMark />
            <span className="hidden text-xs font-semibold uppercase tracking-[0.42em] text-slate-200 sm:block">Ameego Labs</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.28em] text-slate-400 md:flex">
            <a className="transition hover:text-cyan-200" href="#about">About</a>
            <a className="transition hover:text-cyan-200" href="#services">Systems</a>
            <a className="transition hover:text-cyan-200" href="#projects">Work</a>
          </div>

          <div className="flex items-center gap-3">
            {/* Desktop contact button */}
            <a href="#contact" className="hidden rounded-full border border-white/12 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-200/10 md:block">
              Contact
            </a>

            {/* Hamburger button — mobile only */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }} transition={{ duration: 0.3 }} className="h-[2px] w-5 rounded-full bg-slate-200 block" />
              <motion.span animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }} transition={{ duration: 0.2 }} className="h-[2px] w-5 rounded-full bg-slate-200 block" />
              <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }} transition={{ duration: 0.3 }} className="h-[2px] w-5 rounded-full bg-slate-200 block" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: luxuryEase }}
            className="fixed inset-0 z-[55] flex flex-col items-center justify-center bg-[#02030a]/95 backdrop-blur-2xl md:hidden"
          >
            {/* Glow accents */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.08),transparent_60%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(139,92,246,0.08),transparent_60%)]" />

            <nav className="relative flex flex-col items-center gap-2 w-full px-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                  className="w-full rounded-2xl border border-white/8 bg-white/[0.04] px-6 py-5 text-center text-2xl font-bold uppercase tracking-[0.08em] text-slate-100 transition hover:border-cyan-200/30 hover:bg-cyan-200/5 hover:text-cyan-200"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="absolute bottom-10 text-[10px] uppercase tracking-[0.3em] text-slate-600"
            >
              Ameego Labs · Future Digital Engineering
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.82], [1, 0]);

  return (
    <section ref={sectionRef} id="top" className="relative z-10 min-h-screen px-5 pb-16 sm:px-8 lg:px-10">
      <motion.div style={{ scale, y, opacity }} className="relative z-20 mx-auto flex min-h-screen max-w-[1500px] flex-col items-center justify-center text-center pt-24 sm:pt-28">
        <HeroVisualSystem />
        <motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10 flex flex-col items-center">
          <motion.p variants={fadeUp} className="mb-5 text-xs font-semibold uppercase tracking-[0.62em] text-cyan-200/80 sm:text-sm">
            Future Digital Engineering Lab
          </motion.p>
          <motion.div variants={fadeUp} className="metallic-text text-[clamp(4.6rem,16vw,15.5rem)] font-black uppercase leading-[0.72] tracking-[-0.13em]">
            Ameego
          </motion.div>
          <motion.div variants={fadeUp} className="mt-1 text-[clamp(3.2rem,10vw,10rem)] font-black uppercase leading-[0.74] tracking-[-0.11em] text-white">
            Labs
          </motion.div>
          <motion.h1 variants={fadeUp} className="mt-9 max-w-6xl text-balance text-[clamp(2.2rem,6.4vw,7.6rem)] font-semibold leading-[0.9] tracking-[-0.08em] text-slate-50">
            Engineering Digital Experiences For The Future.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-7 max-w-3xl text-balance text-base leading-8 text-slate-300 sm:text-lg lg:text-xl">
            We build AI systems, scalable infrastructure, automation workflows, and premium digital products for modern brands.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8">
            <RecognitionPill />
          </motion.div>
          <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <MagneticButton href="#contact">Start a Project</MagneticButton>
            <MagneticButton href="#services" variant="ghost">Explore Our Systems</MagneticButton>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function BrandMark() {
  return (
    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-200/20 bg-cyan-200/5 shadow-[0_0_42px_rgba(34,211,238,0.28)] overflow-hidden">
      <img src={logoImage} className="h-full w-full object-cover rounded-2xl" alt="Ameego Labs Logo" />
    </span>
  );
}

function HeroVisualSystem() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute left-1/2 top-1/2 h-[92vmin] w-[92vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/10" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute left-1/2 top-1/2 h-[68vmin] w-[68vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-200/10" animate={{ rotate: -360 }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }} />
      <div className="absolute left-1/2 top-1/2 h-[52vmin] w-[52vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_61%)] blur-2xl" />
      <motion.div className="hero-core absolute left-1/2 top-1/2 h-[44vmin] w-[44vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" animate={{ scale: [0.98, 1.06, 0.98], opacity: [0.55, 0.86, 0.55] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <SignalBars />
      <FloatingOrb className="left-[7%] top-[23%] h-28 w-28" delay={0} />
      <FloatingOrb className="right-[9%] top-[30%] h-36 w-36" delay={1.2} />
      <FloatingOrb className="bottom-[13%] left-[18%] h-20 w-20" delay={2.4} />
      <FloatingOrb className="bottom-[10%] right-[20%] h-24 w-24" delay={3.2} />
    </div>
  );
}

function SignalBars() {
  return (
    <div className="absolute inset-x-0 bottom-[8%] flex h-24 items-end justify-center gap-1 opacity-40 [mask-image:linear-gradient(90deg,transparent,black_24%,black_76%,transparent)]">
      {Array.from({ length: 62 }, (_, index) => {
        const style = {
          height: `${18 + ((index * 19) % 72)}%`,
          animationDelay: `${index * -0.08}s`,
        } as CSSProperties;

        return <span key={index} style={style} className="signal-bar w-[3px] rounded-full bg-gradient-to-t from-blue-500/10 via-cyan-300/80 to-violet-300/20" />;
      })}
    </div>
  );
}

function FloatingOrb({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.span
      className={`absolute rounded-full border border-cyan-200/10 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.7),rgba(34,211,238,0.2)_22%,rgba(99,102,241,0.08)_50%,transparent_72%)] blur-[0.2px] ${className}`}
      animate={{ y: [-18, 18, -18], x: [10, -8, 10], rotate: [0, 14, 0] }}
      transition={{ duration: 8.5, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function MagneticButton({ href, children, variant = "primary" }: { href: string; children: string; variant?: "primary" | "ghost" }) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 18 });
  const springY = useSpring(y, { stiffness: 250, damping: 18 });
  const isPrimary = variant === "primary";

  const move = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left - rect.width / 2) * 0.22);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.42);
  };

  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      data-cursor
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      className={`group relative inline-flex min-w-52 items-center justify-center overflow-hidden rounded-full px-7 py-4 text-xs font-bold uppercase tracking-[0.28em] transition ${
        isPrimary ? "bg-cyan-200 text-[#02030a] shadow-[0_0_50px_rgba(34,211,238,0.35)]" : "border border-white/15 bg-white/[0.03] text-cyan-100 backdrop-blur-xl hover:border-cyan-200/50"
      }`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
    </motion.a>
  );
}

function About() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const titleX = useTransform(scrollYProgress, [0, 1], ["-8%", "-2%"]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.25, 0.9]);

  return (
    <section ref={ref} id="about" className="relative z-10 bg-[#02030a] px-5 py-24 sm:px-8 lg:min-h-[165vh] lg:px-10 lg:py-0">
      <div className="top-0 mx-auto grid min-h-screen max-w-[1500px] place-items-center bg-[#02030a] py-0 lg:sticky lg:py-24">
        <motion.div style={{ scale: glowScale }} className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative grid w-full gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="space-y-6">
            <SectionKicker>About Ameego Labs</SectionKicker>
            <motion.h2 style={{ x: titleX }} className="max-w-4xl text-[clamp(3.5rem,10vw,12rem)] font-black uppercase leading-[0.78] tracking-[-0.11em] text-slate-50">
              Digital engineering with a lab mind.
            </motion.h2>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} className="max-w-3xl justify-self-end space-y-8">
            <motion.p variants={fadeUp} className="text-balance text-2xl leading-tight tracking-[-0.04em] text-slate-100 sm:text-4xl">
              We fuse AI automation, software architecture, infrastructure, and brand systems into one integrated innovation layer.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base leading-8 text-slate-400 sm:text-lg">
              Ameego Labs is built for founders, operators, and teams who need more than a vendor. We design the invisible systems behind modern growth: the cloud foundation, the product experience, the AI workflows, and the operational rhythm that makes a digital business feel inevitable.
            </motion.p>
            <motion.div variants={fadeUp} className="grid gap-4 text-sm uppercase tracking-[0.22em] text-slate-400 sm:grid-cols-3">
              <p className="border-t border-cyan-200/20 pt-5">Engineering depth</p>
              <p className="border-t border-cyan-200/20 pt-5">Luxury interface craft</p>
              <p className="border-t border-cyan-200/20 pt-5">Automation velocity</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function RecognitionPill() {
  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-amber-300/25 bg-gradient-to-r from-amber-300/12 via-white/8 to-cyan-300/12 px-4 py-3 text-left shadow-[0_0_60px_rgba(251,191,36,0.12)] backdrop-blur-2xl sm:px-5">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/35 bg-amber-300/15 text-amber-100 shadow-[0_0_20px_rgba(251,191,36,0.18)]">
        ✦
      </span>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-amber-100/70">Recognition USP</p>
        <p className="text-sm font-semibold tracking-[-0.02em] text-slate-100 sm:text-base">Awarded by the Prime Minister of India.</p>
      </div>
    </div>
  );
}

function RecognitionUSP() {
  return (
    <section className="relative z-10 overflow-hidden px-5 py-28 sm:px-8 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="space-y-7">
            <motion.div variants={fadeUp}>
              <SectionKicker>Recognition / USP</SectionKicker>
              <h2 className="mt-5 max-w-5xl text-[clamp(3rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">
                Credibility validated at the highest level.
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Ameego Labs carries founder-led innovation backed by national-level recognition. That moment of being awarded by the Prime Minister of India becomes a powerful trust signal for clients who want ambition, execution, and real-world credibility in one partner.
            </motion.p>
            <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-amber-100/70">National trust</p>
                <p className="mt-3 text-lg font-semibold tracking-[-0.04em] text-white">Recognition that strengthens brand authority.</p>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/70">Founder signal</p>
                <p className="mt-3 text-lg font-semibold tracking-[-0.04em] text-white">Vision paired with execution under pressure.</p>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-violet-100/70">Client confidence</p>
                <p className="mt-3 text-lg font-semibold tracking-[-0.04em] text-white">A premium story before the first meeting begins.</p>
              </div>
            </motion.div>
          </motion.div>
          <RecognitionMomentVisual />
        </div>
      </div>
    </section>
  );
}

function RecognitionMomentVisual() {
  return (
    <motion.div initial={{ opacity: 0, y: 40, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1, ease: luxuryEase }} className="relative overflow-hidden rounded-[2.2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(36,17,7,0.82),rgba(9,10,20,0.92))] p-4 shadow-[0_0_120px_rgba(251,191,36,0.1)] backdrop-blur-2xl sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(251,191,36,0.18),transparent_26%),radial-gradient(circle_at_84%_14%,rgba(255,255,255,0.22),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent_40%)]" />
      <div className="recognition-panel relative flex flex-col sm:block min-h-0 sm:min-h-[34rem] overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#090b14]/50 p-5 sm:p-7">
        
        {/* Real image representing the award moment */}
        <div className="relative w-full aspect-video sm:absolute sm:inset-0 sm:h-full sm:aspect-none overflow-hidden rounded-xl sm:rounded-none">
          <img 
            src={awardImage} 
            className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-700 ease-out hover:scale-105"
            style={{ filter: "brightness(0.7) contrast(1.1) saturate(1.05)", objectPosition: "center 20%" }}
            alt="Awarded by the Prime Minister of India"
          />
          {/* Futuristic atmospheric overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#02030a]/90 via-black/20 to-[#02030a]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(251,191,36,0.15),transparent_60%)]" />
        </div>
        
        {/* Pill Badge (Desktop only) */}
        <div className="absolute left-5 top-5 rounded-full border border-amber-300/20 bg-black/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.32em] text-amber-200/90 backdrop-blur-md shadow-[0_0_15px_rgba(251,191,36,0.1)] z-10 hidden sm:block">
          Official recognition moment
        </div>

        {/* Info panel */}
        <div className="relative mt-5 sm:mt-0 sm:absolute sm:bottom-5 sm:right-5 max-w-full sm:max-w-[20rem] rounded-[1.4rem] border border-white/15 bg-black/50 p-4 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-10">
          {/* Pill Badge (Mobile only) */}
          <div className="inline-block sm:hidden mb-3 rounded-full border border-amber-300/20 bg-black/60 px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-amber-200/90 shadow-[0_0_15px_rgba(251,191,36,0.1)]">
            Official recognition moment
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-amber-200/80">USP</p>
          <p className="mt-3 text-xl font-semibold leading-tight tracking-[-0.05em] text-white">Awarded by the Prime Minister of India.</p>
          <p className="mt-3 text-xs leading-5 text-white/70">A rare validation point that adds prestige, trust, and founder credibility to the Ameego Labs story.</p>
        </div>
      </div>
    </motion.div>
  );
}

function ServiceUniverse() {
  const [activeService, setActiveService] = useState<Service | null>(null);
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const orbitScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.78, 1.04, 0.88]);
  const coreBlur = useTransform(scrollYProgress, [0, 0.5, 1], ["blur(18px)", "blur(0px)", "blur(22px)"]);

  return (
    <section ref={ref} id="services" className="relative z-10 bg-[#02030a] px-5 py-24 sm:px-8 lg:min-h-[230vh] lg:px-10 lg:py-0">
      <div className="top-0 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-center bg-[#02030a] py-0 lg:sticky lg:py-20">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionKicker>Interactive Service Universe</SectionKicker>
            <h2 className="mt-5 max-w-5xl text-[clamp(3rem,8vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">
              Systems orbiting one core.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400 sm:text-base">
            Select a module to enter a holographic view of the systems Ameego Labs designs, builds, and scales.
          </p>
        </div>

        <motion.div style={{ scale: orbitScale }} className="relative rounded-[2rem] lg:min-h-[720px]">
          <NetworkLines />
          <motion.div style={{ rotate: orbitRotate, filter: coreBlur }} className="absolute left-1/2 top-[49%] hidden h-[27rem] w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/10 lg:block" />
          <motion.div style={{ rotate: orbitRotate }} className="absolute left-1/2 top-[49%] hidden h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-200/10 lg:block" />
          <div className="absolute left-1/2 top-[49%] hidden -translate-x-1/2 -translate-y-1/2 text-center lg:block">
            <motion.div className="mx-auto h-32 w-32 rounded-full border border-cyan-200/20 bg-cyan-200/[0.03] shadow-[0_0_100px_rgba(34,211,238,0.25)] backdrop-blur-2xl" animate={{ scale: [1, 1.08, 1], rotate: [0, 8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.42em] text-cyan-100">Ameego Core</p>
          </div>

          <div className="relative z-10 grid gap-4 pt-2 lg:block lg:h-[720px]">
            {services.map((service) => (
              <ServicePanel key={service.id} service={service} onSelect={() => setActiveService(service)} />
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeService ? <ServiceExpansion service={activeService} onClose={() => setActiveService(null)} /> : null}
      </AnimatePresence>
    </section>
  );
}

function NetworkLines() {
  return (
    <svg className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-50 lg:block" viewBox="0 0 1000 720" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#22d3ee" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#38bdf8" stopOpacity="0.65" />
          <stop offset="1" stopColor="#a78bfa" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {[
        "M500 350 C330 260 220 210 180 185",
        "M500 350 C610 230 690 195 740 172",
        "M500 350 C650 405 760 435 840 420",
        "M500 350 C360 430 240 465 165 460",
        "M500 350 C510 455 508 540 500 590",
      ].map((path, index) => (
        <motion.path
          key={path}
          d={path}
          fill="none"
          stroke="url(#line-gradient)"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 1.35, delay: index * 0.12, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

function ServicePanel({ service, onSelect }: { service: Service; onSelect: () => void }) {
  const style = {
    "--orbit-x": service.position.x,
    "--orbit-y": service.position.y,
  } as CSSVars;

  return (
    <motion.button
      layoutId={`service-${service.id}`}
      style={style}
      onClick={onSelect}
      data-cursor
      whileHover={{ y: -10, rotateX: 6, rotateY: -7, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative w-full overflow-hidden rounded-[1.65rem] border border-white/10 bg-white/[0.045] p-5 text-left shadow-[0_30px_120px_rgba(2,6,23,0.35)] outline-none backdrop-blur-2xl transition hover:border-cyan-200/40 lg:absolute lg:left-[var(--orbit-x)] lg:top-[var(--orbit-y)] lg:w-[20rem] lg:-translate-x-1/2 lg:-translate-y-1/2"
    >
      <span className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${service.gradient} opacity-80`} />
      <span className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-300/10 blur-2xl transition group-hover:bg-cyan-300/20" />
      <span className="relative block text-[10px] font-semibold uppercase tracking-[0.32em] text-cyan-100/70">{service.eyebrow}</span>
      <span className="relative mt-6 block text-2xl font-semibold tracking-[-0.05em] text-white">{service.title}</span>
      <span className="relative mt-4 block text-sm leading-6 text-slate-400">{service.description}</span>
      <span className="relative mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-[10px] uppercase tracking-[0.24em] text-slate-400">
        <span>Expand module</span>
        <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
      </span>
    </motion.button>
  );
}

function ServiceExpansion({ service, onClose }: { service: Service; onClose: () => void }) {
  useEscape(onClose);
  useScrollLock();

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#02030a] p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onWheelCapture={(e) => e.stopPropagation()}>
      <motion.button aria-label="Close service module" className="absolute inset-0 cursor-default" onClick={onClose} />
      <motion.article layoutId={`service-${service.id}`} className="relative w-full max-w-6xl overflow-hidden rounded-[2.2rem] border border-cyan-200/20 bg-[#050816]/90 p-6 shadow-[0_0_140px_rgba(14,165,233,0.25)] sm:p-9 lg:p-12">
        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.gradient}`} />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.42em] text-cyan-100/70">{service.eyebrow}</p>
            <h3 className="mt-5 text-[clamp(3rem,8vw,8rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">{service.title}</h3>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">{service.description}</p>
          </div>
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-100">Immersive system stack</p>
            {service.systems.map((item, index) => (
              <motion.div key={item} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + index * 0.08 }} className="flex items-center justify-between border-b border-white/10 pb-4 text-slate-200">
                <span>{item}</span>
                <span className="text-xs uppercase tracking-[0.25em] text-slate-500">0{index + 1}</span>
              </motion.div>
            ))}
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="rounded-2xl border border-cyan-200/15 bg-cyan-200/[0.04] p-5 text-2xl font-semibold tracking-[-0.05em] text-cyan-100">
              {service.metrics}
            </motion.p>
          </div>
        </div>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 1, ease: luxuryEase }} className="mt-10 h-px origin-left bg-gradient-to-r from-cyan-300/70 via-violet-300/40 to-transparent" />
        <button onClick={onClose} className="absolute right-5 top-5 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300 transition hover:border-cyan-200/50 hover:text-cyan-100">
          Close
        </button>
      </motion.article>
    </motion.div>
  );
}

function ProjectsShowcase() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const portalScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.7, 1.12, 1.55]);
  const portalOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0.18, 0.45, 0.08]);

  return (
    <section ref={ref} id="projects" className="relative z-10 bg-[#02030a] px-5 py-24 sm:px-8 lg:min-h-[260vh] lg:px-10 lg:py-0">
      <div className="top-0 mx-auto flex min-h-screen max-w-[1500px] flex-col justify-center bg-[#02030a] py-0 lg:sticky lg:py-20">
        <motion.div style={{ scale: portalScale, opacity: portalOpacity }} className="absolute left-1/2 top-1/2 h-[58vmin] w-[58vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/25 bg-[radial-gradient(circle,rgba(14,165,233,0.2),transparent_66%)] blur-[0.2px]" />
        <div className="relative z-10 mb-10 max-w-5xl">
          <SectionKicker>Featured Projects Showcase</SectionKicker>
          <h2 className="mt-5 text-[clamp(3rem,8vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">Portal case studies.</h2>
        </div>
        <div className="relative z-10 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {projects.map((project, index) => (
            <ProjectPortal key={project.id} project={project} index={index} onSelect={() => setActiveProject(project)} />
          ))}
        </div>
      </div>
      <AnimatePresence>{activeProject ? <ProjectExpansion project={activeProject} onClose={() => setActiveProject(null)} /> : null}</AnimatePresence>
    </section>
  );
}

function ProjectPortal({ project, index, onSelect }: { project: Project; index: number; onSelect: () => void }) {
  return (
    <motion.button
      layoutId={`project-${project.id}`}
      onClick={onSelect}
      data-cursor
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: luxuryEase }}
      whileHover={{ y: -14, scale: 1.02, rotateX: 5 }}
      className="group relative min-h-[31rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 text-left backdrop-blur-2xl [transform-style:preserve-3d] hover:border-cyan-200/40"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.palette} opacity-20 transition group-hover:opacity-34`} />
      <div className="absolute inset-x-8 top-10 h-40 rounded-full bg-white/10 blur-3xl" />
      <MockDevice index={index} />
      <div className="absolute inset-x-6 bottom-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-cyan-100/70">{project.type}</p>
        <h3 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.08em] text-white">{project.title}</h3>
        <p className="mt-5 text-sm leading-6 text-slate-300">{project.impact}</p>
      </div>
    </motion.button>
  );
}

function MockDevice({ index }: { index: number }) {
  const rotate = index === 1 ? "rotate-[-5deg]" : index === 2 ? "rotate-[6deg]" : "rotate-[2deg]";

  return (
    <div className={`absolute left-1/2 top-12 h-64 w-48 -translate-x-1/2 ${rotate} rounded-[1.8rem] border border-white/15 bg-[#030712]/70 p-3 shadow-[0_35px_90px_rgba(0,0,0,0.45)] transition duration-500 group-hover:-translate-y-6 group-hover:rotate-0`}>
      <div className="h-full rounded-[1.25rem] border border-cyan-200/15 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.22),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-4">
        <div className="mb-4 h-2 w-16 rounded-full bg-cyan-200/40" />
        <div className="space-y-2">
          <div className="h-8 rounded-xl bg-white/8" />
          <div className="h-16 rounded-xl border border-cyan-200/10 bg-cyan-200/7" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-14 rounded-xl bg-violet-300/10" />
            <div className="h-14 rounded-xl bg-cyan-300/10" />
          </div>
          <div className="h-20 rounded-xl bg-white/6" />
        </div>
      </div>
    </div>
  );
}

function ProjectExpansion({ project, onClose }: { project: Project; onClose: () => void }) {
  useEscape(onClose);
  useScrollLock();

  return (
    <motion.div className="fixed inset-0 z-50 overflow-y-auto bg-[#02030a] p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onWheelCapture={(e) => e.stopPropagation()}>
      <motion.button aria-label="Close project case study" className="fixed inset-0 cursor-default" onClick={onClose} />
      <motion.article layoutId={`project-${project.id}`} className="relative mx-auto my-8 min-h-[calc(100vh-4rem)] max-w-7xl overflow-hidden rounded-[2.4rem] border border-cyan-200/20 bg-[#050816] p-6 shadow-[0_0_160px_rgba(14,165,233,0.28)] sm:p-10 lg:p-14">
        <div className={`absolute inset-0 bg-gradient-to-br ${project.palette} opacity-16`} />
        <div className="absolute right-[-10%] top-[-10%] h-[32rem] w-[32rem] rounded-full bg-cyan-300/10 blur-3xl" />
        <button onClick={onClose} className="absolute right-5 top-5 z-10 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300 transition hover:border-cyan-200/50 hover:text-cyan-100">
          Close
        </button>
        <div className="relative z-10 grid min-h-[calc(100vh-11rem)] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.42em] text-cyan-100/70">{project.type}</p>
            <h3 className="mt-5 text-[clamp(3.3rem,9vw,9rem)] font-black uppercase leading-[0.78] tracking-[-0.11em] text-white">{project.title}</h3>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">{project.intro}</p>
            <p className="mt-8 text-2xl font-semibold tracking-[-0.05em] text-cyan-100">{project.impact}</p>
          </div>
          <div className="relative min-h-[34rem] overflow-hidden rounded-[2rem] border border-white/10 bg-black/20 p-5">
            <motion.div className="absolute left-1/2 top-1/2 h-[31rem] w-[31rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }} />
            <motion.div className="absolute left-[16%] top-[18%] h-56 w-72 rounded-[1.4rem] border border-cyan-200/15 bg-white/[0.05] p-4 backdrop-blur-xl" initial={{ opacity: 0, x: -50, y: 30 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: 0.25 }}>
              <div className="h-3 w-24 rounded-full bg-cyan-200/40" />
              <div className="mt-8 h-20 rounded-2xl bg-gradient-to-r from-cyan-300/20 to-violet-300/20" />
              <div className="mt-4 grid grid-cols-3 gap-2">
                <span className="h-14 rounded-xl bg-white/10" />
                <span className="h-14 rounded-xl bg-white/7" />
                <span className="h-14 rounded-xl bg-white/10" />
              </div>
            </motion.div>
            <motion.div className="absolute bottom-[13%] right-[10%] h-72 w-52 rounded-[1.8rem] border border-white/15 bg-[#02030a]/70 p-3 shadow-2xl" initial={{ opacity: 0, x: 50, y: 50, rotate: 10 }} animate={{ opacity: 1, x: 0, y: 0, rotate: -5 }} transition={{ delay: 0.35 }}>
              <div className="h-full rounded-[1.2rem] bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.25),transparent_50%),rgba(255,255,255,0.04)] p-4">
                <span className="block h-2 w-16 rounded-full bg-white/20" />
                <span className="mt-8 block h-28 rounded-2xl bg-cyan-200/10" />
                <span className="mt-3 block h-20 rounded-2xl bg-violet-200/10" />
              </div>
            </motion.div>
            <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-3">
              {project.pillars.map((pillar, index) => (
                <motion.p key={pillar} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + index * 0.08 }} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs uppercase tracking-[0.22em] text-slate-300">
                  {pillar}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function AutomationSystems() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const tunnelScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.45]);
  const tunnelRotate = useTransform(scrollYProgress, [0, 1], [-8, 18]);

  return (
    <section ref={ref} className="relative z-10 bg-[#02030a] px-5 py-24 sm:px-8 lg:min-h-[220vh] lg:px-10 lg:py-0">
      <div className="top-0 mx-auto grid min-h-screen max-w-[1500px] gap-12 bg-[#02030a] py-0 lg:sticky lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-20">
        <div className="relative">
          <SectionKicker>AI Automation Systems</SectionKicker>
          <h2 className="mt-5 text-[clamp(3rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">Autonomy without chaos.</h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            We build AI systems that understand context, respect boundaries, and move work through your company while people stay in control.
          </p>
          <motion.div style={{ scale: tunnelScale, rotate: tunnelRotate }} className="pointer-events-none absolute -bottom-44 -left-28 hidden h-80 w-80 rounded-full border border-cyan-200/20 bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_65%)] lg:block" />
        </div>
        <div className="space-y-4">
          {automationSteps.map((step, index) => (
            <ScrollStep key={step.label} step={step} index={index} total={automationSteps.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ScrollStep({ step, index, total, progress }: { step: Step; index: number; total: number; progress: MotionValue<number> }) {
  const start = Math.max(0, index / total - 0.08);
  const center = (index + 0.5) / total;
  const end = Math.min(1, (index + 1) / total + 0.08);
  const opacity = useTransform(progress, [start, center, end], [0.28, 1, 0.28]);
  const x = useTransform(progress, [start, center, end], [60, 0, -20]);
  const scale = useTransform(progress, [start, center, end], [0.96, 1.04, 0.96]);

  return (
    <motion.div style={{ opacity, x, scale }} className="group grid gap-5 border-t border-white/10 py-7 sm:grid-cols-[5rem_1fr]">
      <span className="font-mono text-sm text-cyan-200/80">{step.label}</span>
      <div>
        <h3 className="text-3xl font-semibold tracking-[-0.06em] text-white sm:text-5xl">{step.title}</h3>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400">{step.copy}</p>
      </div>
    </motion.div>
  );
}

function DevOpsInfrastructure() {
  return (
    <section className="relative z-10 overflow-hidden px-5 py-28 sm:px-8 lg:px-10 lg:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
          <SectionKicker>DevOps & Infrastructure Section</SectionKicker>
          <motion.h2 variants={fadeUp} className="mt-5 text-[clamp(3rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">
            Cloud systems that breathe.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Server engineering, automation, and observability become a living foundation that scales quietly behind the scenes.
          </motion.p>
        </motion.div>
        <InfrastructureMap />
      </div>
    </section>
  );
}

function InfrastructureMap() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1, ease: luxuryEase }} className="relative min-h-[38rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(34,211,238,0.18),transparent_50%)]" />
      <svg viewBox="0 0 700 520" className="relative z-10 h-full min-h-[34rem] w-full" aria-hidden="true">
        <defs>
          <linearGradient id="infra-line" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#67e8f9" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        {[
          "M350 70 L170 180 L170 350 L350 455 L530 350 L530 180 Z",
          "M350 70 L350 455",
          "M170 180 L530 350",
          "M530 180 L170 350",
          "M170 180 L350 255 L530 180",
          "M170 350 L350 255 L530 350",
        ].map((path, index) => (
          <motion.path
            key={path}
            d={path}
            stroke="url(#infra-line)"
            strokeWidth="1.2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.62 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.08 }}
          />
        ))}
        {[
          [350, 70, "Edge"],
          [170, 180, "API"],
          [530, 180, "CI/CD"],
          [350, 255, "Core"],
          [170, 350, "Data"],
          [530, 350, "Ops"],
          [350, 455, "Scale"],
        ].map(([cx, cy, label], index) => (
          <motion.g key={String(label)} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.35 + index * 0.08 }}>
            <circle cx={Number(cx)} cy={Number(cy)} r="30" fill="rgba(2,6,23,0.75)" stroke="rgba(125,211,252,0.35)" />
            <circle cx={Number(cx)} cy={Number(cy)} r="5" fill="#67e8f9" />
            <text x={Number(cx)} y={Number(cy) + 52} textAnchor="middle" fill="rgba(226,232,240,0.75)" fontSize="12" letterSpacing="4">{label}</text>
          </motion.g>
        ))}
      </svg>
    </motion.div>
  );
}

function SaasEngineering() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const deviceY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const deviceRotate = useTransform(scrollYProgress, [0, 1], [8, -8]);

  return (
    <section ref={ref} className="relative z-10 px-5 py-28 sm:px-8 lg:px-10 lg:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div style={{ y: deviceY, rotateY: deviceRotate }} className="relative order-2 min-h-[36rem] rounded-[2.2rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-2xl lg:order-1 [transform-style:preserve-3d]">
          <div className="absolute inset-0 rounded-[2.2rem] bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.18),transparent_48%)]" />
          <div className="relative mx-auto mt-6 h-[30rem] max-w-[42rem] overflow-hidden rounded-[1.8rem] border border-white/12 bg-[#040714] p-5 shadow-[0_35px_140px_rgba(0,0,0,0.55)]">
            <div className="mb-5 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-cyan-300/70" />
              <span className="h-3 w-3 rounded-full bg-violet-300/60" />
              <span className="h-3 w-3 rounded-full bg-white/30" />
            </div>
            <div className="grid h-[25rem] gap-4 sm:grid-cols-[0.8fr_1.2fr]">
              <div className="space-y-3 rounded-3xl border border-white/10 bg-white/[0.035] p-4">
                <div className="h-16 rounded-2xl bg-cyan-200/10" />
                <div className="h-28 rounded-2xl bg-white/7" />
                <div className="h-24 rounded-2xl bg-violet-200/10" />
              </div>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.035] p-4">
                <div className="h-32 rounded-2xl bg-gradient-to-r from-cyan-300/18 to-violet-300/16" />
                <div className="grid grid-cols-3 gap-3">
                  <span className="h-24 rounded-2xl bg-white/8" />
                  <span className="h-24 rounded-2xl bg-white/6" />
                  <span className="h-24 rounded-2xl bg-white/8" />
                </div>
                <div className="h-24 rounded-2xl bg-cyan-200/8" />
              </div>
            </div>
          </div>
        </motion.div>
        <div className="order-1 lg:order-2">
          <SectionKicker>SaaS & Product Engineering</SectionKicker>
          <h2 className="mt-5 text-[clamp(3rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">Launch faster. Feel more expensive.</h2>
          <div className="mt-8 space-y-6">
            {productSteps.map((step) => (
              <div key={step.label} className="border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-100/70">{step.label}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkflowShowcase() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="relative z-10 px-5 py-28 sm:px-8 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <SectionKicker>Workflow & Automation Showcase</SectionKicker>
            <h2 className="mt-5 max-w-5xl text-[clamp(3rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">Every workflow becomes a constellation.</h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            We connect fragmented tools into intelligent pathways that can sense, route, update, alert, and report without adding operational drag.
          </p>
        </div>
        <div className="relative mt-14 min-h-[34rem] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-2xl">
          <svg viewBox="0 0 1100 500" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <motion.path d="M80 260 C210 70 350 110 470 230 S720 430 1010 175" fill="none" stroke="rgba(103,232,249,0.82)" strokeWidth="2" style={{ pathLength }} />
            <motion.path d="M90 340 C260 420 370 350 455 255 S690 55 1015 330" fill="none" stroke="rgba(167,139,250,0.42)" strokeWidth="1.2" style={{ pathLength }} />
          </svg>
          <div className="relative z-10 grid min-h-[31rem] gap-4 md:grid-cols-4">
            {["Lead captured", "AI qualifies", "Ops triggered", "Revenue reported"].map((item, index) => (
              <motion.div key={item} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-[#030712]/60 p-5 backdrop-blur-xl">
                <span className="text-xs uppercase tracking-[0.3em] text-cyan-100/60">0{index + 1}</span>
                <div>
                  <span className="mb-5 block h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_22px_rgba(34,211,238,0.9)]" />
                  <h3 className="text-2xl font-semibold tracking-[-0.05em] text-white">{item}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  const metrics = [
    ["3.4x", "Average workflow throughput increase"],
    ["62%", "Cloud waste reduced through tuned infrastructure"],
    ["11m", "Fastest AI response loop after deployment"],
    ["99.99%", "Target uptime for launch-critical platforms"],
  ];

  return (
    <section className="relative z-10 px-5 py-28 sm:px-8 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker>Client Results / Metrics</SectionKicker>
        <h2 className="mt-5 max-w-5xl text-[clamp(3rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">Signals that compound.</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {metrics.map(([value, label], index) => (
            <motion.div key={value} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: index * 0.08 }} className="border-t border-cyan-200/20 pt-6">
              <p className="text-[clamp(3rem,7vw,6.5rem)] font-black leading-none tracking-[-0.1em] text-white">{value}</p>
              <p className="mt-4 max-w-xs text-sm uppercase leading-6 tracking-[0.24em] text-slate-400">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="relative z-10 px-5 py-28 sm:px-8 lg:px-10 lg:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionKicker>Testimonials</SectionKicker>
            <h2 className="mt-5 text-[clamp(3rem,8vw,8rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">Trusted by builders moving fast.</h2>
          </div>
        </div>
        <div className="space-y-8">
          {testimonials.map((testimonial, index) => (
            <motion.figure key={testimonial.name} initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.8, ease: luxuryEase }} className="grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-[1fr_0.35fr]">
              <blockquote className="text-balance text-3xl font-semibold leading-tight tracking-[-0.06em] text-slate-100 sm:text-5xl">
                "{testimonial.quote}"
              </blockquote>
              <figcaption className="self-end text-sm uppercase tracking-[0.24em] text-slate-400">
                <span className="block text-cyan-100">{testimonial.name}</span>
                <span className="mt-2 block">{testimonial.title}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FutureVision() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.08, 1.45]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.7, 0.05]);

  return (
    <section ref={ref} className="relative z-10 min-h-screen overflow-hidden px-5 py-28 sm:px-8 lg:px-10 lg:py-40">
      <motion.div style={{ scale, opacity }} className="absolute left-1/2 top-1/2 h-[92vmin] w-[92vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20 bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_62%)]" />
      <div className="relative mx-auto grid min-h-[70vh] max-w-[1500px] place-items-center text-center">
        <div>
          <SectionKicker>Future Vision Section</SectionKicker>
          <h2 className="mx-auto mt-6 max-w-6xl text-balance text-[clamp(3.5rem,10vw,12rem)] font-black uppercase leading-[0.78] tracking-[-0.11em] text-white">
            The next interface is operational intelligence.
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">
            We believe the best digital products will feel alive: designed with taste, engineered with discipline, and powered by automation that disappears into the experience.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactExperience() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section id="contact" className="relative z-10 px-5 pb-8 pt-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[2.4rem] border border-cyan-200/15 bg-white/[0.045] p-6 shadow-[0_0_160px_rgba(14,165,233,0.18)] backdrop-blur-2xl sm:p-9 lg:p-12">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <SectionKicker>Contact Experience</SectionKicker>
            <h2 className="mt-5 text-[clamp(3.2rem,8vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">Start the future layer.</h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Tell us what you are building, automating, scaling, or reinventing. We will respond with a focused path for your next digital system.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Name" name="name" />
              <Input label="Email" name="email" type="email" />
            </div>
            <Input label="Company" name="company" />
            <label className="group grid gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 group-focus-within:text-cyan-100">Mission brief</span>
              <textarea name="brief" rows={5} className="resize-none rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50 focus:bg-cyan-200/[0.03]" placeholder="AI automation, SaaS platform, cloud infrastructure, product design..." />
            </label>
            <button type="submit" data-cursor className="group relative mt-2 overflow-hidden rounded-full bg-cyan-200 px-7 py-5 text-xs font-black uppercase tracking-[0.3em] text-[#02030a] transition hover:shadow-[0_0_70px_rgba(34,211,238,0.38)]">
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition duration-700 group-hover:translate-x-full" />
              <span className="relative">Transmit Project Signal</span>
            </button>
          </form>
        </div>
        
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-cyan-100/70 mb-4">Corporate Office</p>
              <p className="text-base leading-6 text-slate-200">3/38, Vinamra Khand<br />Gomti Nagar, Lucknow<br />Uttar Pradesh 226028<br />India</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-cyan-100/70 mb-4">Registered Office</p>
              <p className="text-base leading-6 text-slate-200">Ward No. 23, Town Hall<br />Ghazipur, Uttar Pradesh<br />India 233001</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <a href="tel:+917007901057" className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition hover:border-cyan-200/40 hover:bg-cyan-200/[0.03]">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-2">Phone</p>
                <p className="text-base font-semibold tracking-[-0.03em] text-cyan-100">+91 7007 901 057</p>
              </a>
              <a href="mailto:info@ameegolabs.com" className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition hover:border-cyan-200/40 hover:bg-cyan-200/[0.03]">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-2">Email</p>
                <p className="text-base font-semibold tracking-[-0.03em] text-cyan-100">info@ameegolabs.com</p>
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7118.716862525527!2d81.025197!3d26.860351000000005!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be2bca9a1186b%3A0x6936145b34a852ca!2sAmeego%20Labs%20Pvt%20Ltd!5e0!3m2!1sen!2sus!4v1779517386423!5m2!1sen!2sus" 
              className="h-full w-full min-h-[400px] border-0"
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02030a]/20 to-transparent" />
          </div>
        </div>
        
        <footer className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 text-xs uppercase tracking-[0.25em] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Ameego Labs</p>
          <p>AI. Cloud. Product. Automation.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="transition hover:text-cyan-200">Privacy Policy</Link>
            <Link to="/terms-of-service" className="transition hover:text-cyan-200">Terms of Service</Link>
          </div>
        </footer>
      </div>
    </section>
  );
}

function Input({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="group grid gap-3">
      <span className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400 group-focus-within:text-cyan-100">{label}</span>
      <input name={name} type={type} className="rounded-full border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50 focus:bg-cyan-200/[0.03]" />
    </label>
  );
}

function SectionKicker({ children }: { children: string }) {
  return <p className="text-xs font-bold uppercase tracking-[0.45em] text-cyan-200/75">{children}</p>;
}

function useEscape(onEscape: () => void) {
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape();
    };

    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [onEscape]);
}

type FeatureCard = {
  id: string;
  title: string;
  description: string;
  techLabels: string[];
  iconSvg: string;
  gradient: string;
  size: "large" | "medium" | "small";
  position: "left" | "center" | "right";
};

const features: FeatureCard[] = [
  {
    id: "rapid-deployment",
    title: "Rapid Deployment",
    description: "Ship production-ready systems in weeks, not months. Our deployment pipelines are engineered for velocity without compromising reliability.",
    techLabels: ["CI/CD", "Zero-downtime", "Auto-scaling"],
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    gradient: "from-cyan-300 via-blue-500 to-violet-500",
    size: "large",
    position: "left",
  },
  {
    id: "human-centered",
    title: "Human-Centered UX",
    description: "Interfaces that feel intuitive from first touch. Every interaction is designed around human behavior, not technical constraints.",
    techLabels: ["Cognitive UX", "Micro-interactions", "Accessibility"],
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    gradient: "from-violet-300 via-fuchsia-500 to-cyan-300",
    size: "medium",
    position: "center",
  },
  {
    id: "ai-augmented",
    title: "AI-Augmented Systems",
    description: "Intelligence woven into every layer. From predictive analytics to autonomous workflows, AI becomes a natural extension of your operations.",
    techLabels: ["LLM integration", "Predictive", "Autonomous"],
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 6v6l4 2"/></svg>`,
    gradient: "from-sky-300 via-cyan-400 to-slate-200",
    size: "large",
    position: "right",
  },
  {
    id: "enterprise-security",
    title: "Enterprise Security",
    description: "Military-grade protection built from day one. End-to-end encryption, compliance frameworks, and threat detection as standard practice.",
    techLabels: ["SOC 2", "End-to-end encryption", "Zero-trust"],
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    gradient: "from-emerald-300 via-cyan-400 to-blue-500",
    size: "medium",
    position: "left",
  },
  {
    id: "automation",
    title: "Automation Infrastructure",
    description: "Eliminate repetitive work with intelligent automation. From data pipelines to customer journeys, every process becomes self-optimizing.",
    techLabels: ["RPA", "Workflow engines", "Self-healing"],
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    gradient: "from-amber-300 via-orange-400 to-red-400",
    size: "medium",
    position: "center",
  },
  {
    id: "realtime-support",
    title: "Real-Time Support",
    description: "24/7 system intelligence that never sleeps. Proactive monitoring, instant diagnostics, and predictive issue resolution.",
    techLabels: ["Live monitoring", "Auto-diagnostics", "Predictive alerts"],
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
    gradient: "from-rose-300 via-pink-400 to-fuchsia-500",
    size: "medium",
    position: "right",
  },
];

function WhyTeamsChooseAmeego() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.2, 0.8]);
  const gridRotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  return (
    <section ref={ref} className="relative z-10 overflow-hidden bg-[#02030a] px-5 py-24 sm:px-8 lg:px-10 lg:py-36">
      <motion.div style={{ scale: glowScale }} className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/15 bg-[radial-gradient(circle,rgba(34,211,238,0.12),transparent_58%)] blur-3xl" />
      <NeuralNetworkBackground />
      <div className="relative mx-auto max-w-[1500px]">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: luxuryEase }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.52em] text-cyan-200/80 mb-6">Why Teams Choose Ameego</p>
          <h2 className="text-[clamp(3rem,8vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.1em] text-white">
            Built for businesses that need speed, intelligence, reliability, and scalable digital systems.
          </h2>
        </motion.div>
        <motion.div style={{ rotate: gridRotate }} className="grid gap-4 md:gap-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:grid-rows-[auto_auto]">
          {features.map((feature, index) => (
            <FeatureCardComponent key={feature.id} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function NeuralNetworkBackground() {
  return (
    <svg className="pointer-events-none absolute inset-0 opacity-20" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="neural-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#22d3ee" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#38bdf8" stopOpacity="0.4" />
          <stop offset="1" stopColor="#a78bfa" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {[
        "M100 400 C200 200 300 600 500 400 S800 200 900 400",
        "M150 300 C250 150 350 450 550 300 S850 150 950 300",
        "M100 500 C200 650 300 350 500 500 S800 650 900 500",
        "M200 400 H800",
        "M500 200 V600",
      ].map((path, index) => (
        <motion.path
          key={path}
          d={path}
          stroke="url(#neural-line)"
          strokeWidth="0.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.4 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: index * 0.15 }}
        />
      ))}
      {Array.from({ length: 24 }, (_, i) => {
        const x = 100 + (i * 350) % 800;
        const y = 150 + (i * 180) % 500;
        return (
          <motion.circle
            key={`node-${i}`}
            cx={x}
            cy={y}
            r="3"
            fill="#22d3ee"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 0.6, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.05 }}
          />
        );
      })}
    </svg>
  );
}

function FeatureCardComponent({ feature, index }: { feature: FeatureCard; index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const sizeClasses = {
    large: "lg:row-span-2",
    medium: "lg:row-span-1",
    small: "lg:row-span-1",
  };

  return (
    <motion.div
      ref={cardRef}
      layoutId={`feature-${feature.id}`}
      initial={{ opacity: 0, y: 60, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: luxuryEase }}
      whileHover={{ y: -8, scale: 1.02, rotateX: 4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-2xl ${sizeClasses[feature.size]} [transform-style:preserve-3d] transition-all duration-500 hover:border-cyan-200/40`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-10 transition-opacity duration-500 group-hover:opacity-20`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),rgba(34,211,238,0.12),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ '--mouse-x': `${mousePosition}px`, '--mouse-y': `${mousePosition}px` } as CSSVars} />
      
        <div className="relative z-10 h-full flex flex-col">
          <div className="mb-6 flex items-start justify-between">
            <motion.div 
              className="h-12 w-12 text-cyan-200"
              dangerouslySetInnerHTML={{ __html: feature.iconSvg }}
              animate={{ scale: isHovered ? 1.15 : 1, rotate: isHovered ? 5 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              style={{ filter: `drop-shadow(0 0 ${isHovered ? 12 : 6}px rgba(34,211,238,${isHovered ? 0.6 : 0.3}))` }}
            />
            <div className="flex gap-2">
              {feature.techLabels.slice(0, 2).map((label, i) => (
                <span key={i} className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-100/60 backdrop-blur-sm">
                  {label}
                </span>
              ))}
            </div>
          </div>
        
        <h3 className="text-2xl font-bold tracking-[-0.05em] text-white mb-3 group-hover:text-cyan-100 transition-colors duration-300">
          {feature.title}
        </h3>
        
        <p className="text-sm leading-6 text-slate-300 mb-6 flex-grow">
          {feature.description}
        </p>
        
        <div className="space-y-3">
          <div className="h-px w-full bg-gradient-to-r from-white/10 via-cyan-200/30 to-transparent" />
          <div className="flex flex-wrap gap-2">
            {feature.techLabels.map((label, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 0.7, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400"
              >
                {label}
              </motion.span>
            ))}
          </div>
        </div>
        
        <motion.div 
          className="absolute inset-x-6 bottom-6 flex items-center gap-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          initial={{ y: 10 }}
          animate={{ y: isHovered ? 0 : 10 }}
        >
          <span className="h-px flex-grow bg-gradient-to-r from-cyan-200/50 to-transparent" />
          <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-cyan-200">Explore system</span>
          <span className="text-cyan-200">→</span>
        </motion.div>
      </div>
      
      <motion.div 
        className={`absolute inset-0 rounded-[1.8rem] bg-gradient-to-r ${feature.gradient} opacity-0 blur-xl transition-opacity duration-500`}
        animate={{ opacity: isHovered ? 0.08 : 0 }}
      />
      
      <div className="pointer-events-none absolute inset-0 rounded-[1.8rem] border border-transparent transition-all duration-500 group-hover:border-cyan-200/30" />
      
      <motion.div 
        className="absolute inset-0 rounded-[1.8rem] bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300"
        animate={{ opacity: isHovered ? 1 : 0 }}
      />
    </motion.div>
  );
}

function PrivacyPolicyPage() {
  useLenisSmoothScroll();

  return (
    <main className="relative overflow-clip bg-[#02030a] text-white selection:bg-cyan-300 selection:text-[#02030a]">
      <DreamscapeBackground />
      <div className="relative z-10 px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/80 hover:text-cyan-100 transition mb-8">
            <span>←</span> Back to Home
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: luxuryEase }}
            className="mb-8"
          >
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-[0.82] tracking-[-0.08em] text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-100/70">Ameego Labs Pvt Ltd</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: luxuryEase }}
            className="mb-12 rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
          >
            <p className="text-base leading-7 text-slate-300">
              This is the company-wide privacy policy for Ameego Labs Pvt Ltd. It covers principles and practices that apply across all our products. For product-specific data practices (such as Google API usage), select a product from the sidebar.
            </p>
            <p className="mt-4 text-sm font-mono uppercase tracking-[0.18em] text-cyan-100/60">Last updated: April 13, 2026</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: luxuryEase }}
            className="space-y-8"
          >
            <PolicySection number="1" title="About Ameego Labs">
              <p className="text-base leading-7 text-slate-300 mb-4">
                Ameego Labs Pvt Ltd is a software company based in Lucknow, Uttar Pradesh, India. We develop and operate multiple software products and services for businesses, educational institutions, and individual users. Our products include, but are not limited to:
              </p>
              <ul className="space-y-2 text-base leading-6 text-slate-300 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Ameego Nexus</strong> — Social media management and automation platform</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>ReviewMagic</strong> — Google Business Profile management and review automation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>AmeeGo eSchool</strong> — School ERP and management system</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Video Marketing</strong> — Video content management platform (upcoming)</span>
                </li>
              </ul>
              <p className="mt-4 text-base leading-7 text-slate-300">
                This policy covers general data practices for all products. Each product may collect additional data specific to its features — see the relevant product tab in the sidebar for details.
              </p>
            </PolicySection>

            <PolicySection number="2" title="Information We Collect">
              <h3 className="text-lg font-semibold tracking-[-0.04em] text-cyan-100 mb-3">Account Information</h3>
              <p className="text-base leading-7 text-slate-300 mb-6">
                Name, email address, organization name, address, phone number, and billing details when you register for any Ameego Labs product.
              </p>
              
              <h3 className="text-lg font-semibold tracking-[-0.04em] text-cyan-100 mb-3">Usage Data</h3>
              <p className="text-base leading-7 text-slate-300 mb-6">
                IP address, browser type, device information, pages visited, features used, timestamps, and session data — collected via server logs and analytics tools.
              </p>
              
              <h3 className="text-lg font-semibold tracking-[-0.04em] text-cyan-100 mb-3">Communications</h3>
              <p className="text-base leading-7 text-slate-300 mb-6">
                Messages you send us via email, contact forms, or support tickets.
              </p>
              
              <h3 className="text-lg font-semibold tracking-[-0.04em] text-cyan-100 mb-3">Product-Specific Data</h3>
              <p className="text-base leading-7 text-slate-300">
                Each product may collect additional data as described in the product-specific sections (see sidebar). For example, Ameego Nexus collects connected social media account data; ReviewMagic collects Google Business Profile data via Google OAuth.
              </p>
            </PolicySection>

            <PolicySection number="3" title="How We Use Your Information">
              <ul className="space-y-3 text-base leading-6 text-slate-300 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To provide, operate, and maintain our products and services.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To authenticate users and manage accounts securely.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To process payments and subscriptions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To respond to support inquiries and feedback.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To analyze usage patterns and improve product features.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To send transactional notifications (e.g., billing receipts, security alerts).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To send marketing communications where you have given consent (you can opt out at any time).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>To comply with legal obligations.</span>
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="4" title="Data Sharing">
              <p className="text-base leading-7 text-slate-300 mb-6">
                We do not sell, rent, or trade your personal data. We may share limited information with:
              </p>
              <div className="overflow-hidden rounded-xl border border-white/10">
                <table className="w-full text-left">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">Recipient</th>
                      <th className="px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="px-4 py-3 text-sm text-slate-200">Cloud hosting providers</td>
                      <td className="px-4 py-3 text-sm text-slate-300">To store and process data on our behalf (under data processing agreements)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-slate-200">Payment processors</td>
                      <td className="px-4 py-3 text-sm text-slate-300">To process subscription payments securely</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-slate-200">Analytics services</td>
                      <td className="px-4 py-3 text-sm text-slate-300">Aggregated, anonymized usage analytics only</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-slate-200">Third-party platforms you connect</td>
                      <td className="px-4 py-3 text-sm text-slate-300">Only data you explicitly authorize through OAuth or API connections (e.g., Google, social networks)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-slate-200">Law enforcement or regulators</td>
                      <td className="px-4 py-3 text-sm text-slate-300">Only when legally required under applicable Indian law or court order</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </PolicySection>

            <PolicySection number="5" title="Data Security">
              <p className="text-base leading-7 text-slate-300 mb-4">
                We implement industry-standard security measures including:
              </p>
              <ul className="space-y-2 text-base leading-6 text-slate-300 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>HTTPS / TLS encryption for all data in transit.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>AES-256 encryption for sensitive data at rest (tokens, passwords).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Role-based access controls — employees access only the data necessary for their role.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Regular security reviews and dependency updates.</span>
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="6" title="Data Retention">
              <p className="text-base leading-7 text-slate-300">
                We retain your data for as long as your account is active, or as long as necessary to provide services, comply with legal obligations, resolve disputes, or enforce our agreements. Upon account deletion, personal data is removed within 30 days unless retention is required by law.
              </p>
            </PolicySection>

            <PolicySection number="7" title="Your Rights">
              <p className="text-base leading-7 text-slate-300 mb-4">
                You have the right to:
              </p>
              <ul className="space-y-2 text-base leading-6 text-slate-300 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Access</strong> — Request a copy of the data we hold about you.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Correction</strong> — Update inaccurate or incomplete information by logging into your account or contacting us.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Deletion</strong> — Request deletion of your account and personal data. Email info@ameegolabs.com with subject "Data Deletion Request".</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Portability</strong> — Request your data in a machine-readable format.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Objection</strong> — Object to processing of your data for marketing purposes at any time.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span><strong>Revoke Third-Party Access</strong> — Revoke any OAuth connection (Google, social networks) at any time via the respective platform's account settings.</span>
                </li>
              </ul>
            </PolicySection>

            <PolicySection number="8" title="Cookies & Tracking">
              <p className="text-base leading-7 text-slate-300">
                We use cookies for authentication (keeping you logged in), session management, and usage analytics. We do not use cookies for cross-site advertising or tracking. You can control cookie settings via your browser. Disabling authentication cookies may prevent you from logging in.
              </p>
            </PolicySection>

            <PolicySection number="9" title="Children's Privacy">
              <p className="text-base leading-7 text-slate-300">
                Our products are intended for business use and are not directed at children under 18. We do not knowingly collect personal data from minors. If you believe a minor has provided us data, please contact us immediately.
              </p>
            </PolicySection>

            <PolicySection number="10" title="Changes to This Policy">
              <p className="text-base leading-7 text-slate-300">
                We may update this Privacy Policy from time to time. Changes are posted here with a revised "Last Updated" date. Significant changes will be communicated via email or in-product notification. Continued use of any Ameego Labs product after changes are posted constitutes acceptance of the revised policy.
              </p>
            </PolicySection>

            <PolicySection number="11" title="Contact Us">
              <div className="rounded-xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
                <p className="text-base font-semibold tracking-[-0.04em] text-white mb-2">Ameego Labs Pvt Ltd</p>
                <p className="text-base leading-6 text-slate-300 mb-1">3/38 Vinamra Khand, Gomti Nagar, Lucknow</p>
                <p className="text-base leading-6 text-slate-300 mb-1">Uttar Pradesh 226028, India</p>
                <p className="text-base leading-6 text-slate-300 mb-4"><strong>Email:</strong> <a href="mailto:info@ameegolabs.com" className="text-cyan-200 hover:text-cyan-100 transition">info@ameegolabs.com</a></p>
                <p className="text-base leading-6 text-slate-300 mb-1"><strong>Phone:</strong> <a href="tel:+917007901057" className="text-cyan-200 hover:text-cyan-100 transition">+91 7007 901 057</a></p>
                <p className="text-base leading-6 text-slate-300"><strong>Website:</strong> ameegolabs.com</p>
              </div>
            </PolicySection>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

function TermsOfServicePage() {
  useLenisSmoothScroll();

  return (
    <main className="relative overflow-clip bg-[#02030a] text-white selection:bg-cyan-300 selection:text-[#02030a]">
      <DreamscapeBackground />
      <div className="relative z-10 px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/80 hover:text-cyan-100 transition mb-8">
            <span>←</span> Back to Home
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: luxuryEase }}
            className="mb-8"
          >
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-[0.82] tracking-[-0.08em] text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-cyan-100/70">Ameego Labs Pvt Ltd</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: luxuryEase }}
            className="mb-12 rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl"
          >
            <p className="text-base leading-7 text-slate-300">
              These are the company-wide terms that apply to all Ameego Labs products and services. Product-specific terms (including Google API usage, acceptable use policies, and AI-feature terms) are in each product's tab in the sidebar.
            </p>
            <p className="mt-4 text-sm font-mono uppercase tracking-[0.18em] text-cyan-100/60">Last updated: April 13, 2026</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: luxuryEase }}
            className="space-y-8"
          >
            <PolicySection number="1" title="Agreement to Terms">
              <p className="text-base leading-7 text-slate-300">
                By accessing or using any product or service provided by Ameego Labs Pvt Ltd ("Company," "we," "us," or "our"), you agree to be bound by these Terms of Service. If you do not agree, do not use our services. These terms apply to all Ameego Labs products including Ameego Nexus, ReviewMagic, AmeeGo eSchool, and any future products.
              </p>
            </PolicySection>

            <PolicySection number="2" title="Eligibility">
              <p className="text-base leading-7 text-slate-300">
                Our products are intended for business use by individuals who are at least 18 years old. By using our services, you represent that you have the authority to bind any organization you represent to these terms.
              </p>
            </PolicySection>

            <PolicySection number="3" title="Account Registration">
              <p className="text-base leading-7 text-slate-300">
                You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. Notify us immediately at info@ameegolabs.com if you suspect unauthorized access.
              </p>
            </PolicySection>

            <PolicySection number="4" title="Payments & Subscriptions">
              <p className="text-base leading-7 text-slate-300">
                If you purchase a subscription to any Ameego Labs product, you agree to pay the applicable fees at checkout. All payments are processed by third-party payment processors; their terms and privacy policies apply to payment transactions. Fees are non-refundable unless otherwise required by applicable law or stated in a product-specific offer.
              </p>
            </PolicySection>

            <PolicySection number="5" title="Intellectual Property">
              <p className="text-base leading-7 text-slate-300 mb-4">
                All software, content, trademarks, logos, and product names belonging to Ameego Labs Pvt Ltd are the exclusive property of the company and are protected by applicable intellectual property laws. You may not reproduce, modify, or distribute our proprietary content without prior written permission.
              </p>
              <p className="text-base leading-7 text-slate-300">
                Content you create using our products (posts, replies, documents) remains your intellectual property. By using our services, you grant Ameego Labs a limited license to process and store your content solely to provide the service.
              </p>
            </PolicySection>

            <PolicySection number="6" title="Prohibited Conduct">
              <p className="text-base leading-7 text-slate-300 mb-4">
                You agree not to use any Ameego Labs product to:
              </p>
              <ul className="space-y-2 text-base leading-6 text-slate-300 ml-6">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Violate any applicable law or regulation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Infringe the intellectual property rights of any third party.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Transmit malware, viruses, or malicious code.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Attempt to gain unauthorized access to our systems or other users' accounts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Use our services to spam, harass, or deceive any person or organization.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Resell, sublicense, or white-label our services without written authorization.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-200 mt-1">→</span>
                  <span>Scrape, harvest, or extract data from our platforms in an unauthorized manner.</span>
                </li>
              </ul>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Product-specific prohibited conduct (e.g., fake reviews) is detailed in each product's tab.
              </p>
            </PolicySection>

            <PolicySection number="7" title="Cookies">
              <p className="text-base leading-7 text-slate-300">
                We use cookies for authentication, session management, and analytics. By using our services, you consent to cookies as described in our Privacy Policy.
              </p>
            </PolicySection>

            <PolicySection number="8" title="Disclaimer of Warranties">
              <p className="text-base leading-7 text-slate-300">
                Our services are provided "as is" and "as available" without warranties of any kind, express or implied, including fitness for a particular purpose, merchantability, or uninterrupted service. We do not warrant that our services will be error-free or that results obtained from them will be accurate.
              </p>
            </PolicySection>

            <PolicySection number="9" title="Limitation of Liability">
              <p className="text-base leading-7 text-slate-300">
                To the maximum extent permitted by applicable law, Ameego Labs Pvt Ltd shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of any of our products or services. Our total aggregate liability for any claim shall not exceed the total amount you paid us in the twelve months preceding the claim.
              </p>
            </PolicySection>

            <PolicySection number="10" title="Indemnification">
              <p className="text-base leading-7 text-slate-300">
                You agree to indemnify and hold harmless Ameego Labs Pvt Ltd, its officers, directors, employees, and agents from any claims, liabilities, damages, and expenses (including legal fees) arising from your use of our services, your violation of these Terms, or your infringement of any third-party rights.
              </p>
            </PolicySection>

            <PolicySection number="11" title="Changes to Terms">
              <p className="text-base leading-7 text-slate-300">
                We may update these Terms from time to time. Continued use of any Ameego Labs product after changes are posted constitutes acceptance of the revised Terms. Significant changes will be notified via email or in-product notice.
              </p>
            </PolicySection>

            <PolicySection number="12" title="Governing Law">
              <p className="text-base leading-7 text-slate-300">
                These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Lucknow, Uttar Pradesh, India.
              </p>
            </PolicySection>

            <PolicySection number="13" title="Severability & Waiver">
              <p className="text-base leading-7 text-slate-300">
                If any provision of these Terms is found invalid, the remaining provisions continue in full force. Failure to enforce any right does not constitute a waiver of that right.
              </p>
            </PolicySection>

            <PolicySection number="14" title="Contact">
              <div className="rounded-xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
                <p className="text-base font-semibold tracking-[-0.04em] text-white mb-2">Ameego Labs Pvt Ltd</p>
                <p className="text-base leading-6 text-slate-300 mb-1">3/38 Vinamra Khand, Gomti Nagar, Lucknow</p>
                <p className="text-base leading-6 text-slate-300 mb-1">Uttar Pradesh 226028, India</p>
                <p className="text-base leading-6 text-slate-300 mb-4"><strong>Email:</strong> <a href="mailto:info@ameegolabs.com" className="text-cyan-200 hover:text-cyan-100 transition">info@ameegolabs.com</a></p>
                <p className="text-base leading-6 text-slate-300"><strong>Phone:</strong> <a href="tel:+917007901057" className="text-cyan-200 hover:text-cyan-100 transition">+91 7007 901 057</a></p>
              </div>
            </PolicySection>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

function PolicySection({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-xl">
      <div className="flex items-center gap-4 mb-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-200/30 bg-cyan-200/5 text-lg font-bold text-cyan-100">
          {number}
        </span>
        <h2 className="text-xl font-semibold tracking-[-0.04em] text-white">{title}</h2>
      </div>
      <div className="text-slate-300">{children}</div>
    </div>
  );
}

export default App;