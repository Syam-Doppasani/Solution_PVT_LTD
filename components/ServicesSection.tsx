import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Box,
  Cloud,
  Code2,
  Network,
  Smartphone,
} from "lucide-react";

type Service = {
  title: string;
  description: string;
  icon: typeof Bot;
  accent: "blue" | "orange" | "violet" | "cyan";
};

const leftServices: Service[] = [
  {
    title: "AI & Automation",
    description: "Intelligent systems to automate and scale your operations.",
    icon: Bot,
    accent: "orange",
  },
  {
    title: "Custom Software",
    description: "Tailored solutions built for your unique business needs.",
    icon: Code2,
    accent: "blue",
  },
  {
    title: "Web & Mobile",
    description: "Modern, high-performance web and mobile applications.",
    icon: Smartphone,
    accent: "violet",
  },
  {
    title: "Browser Tools",
    description: "Focused extensions that make everyday online work faster.",
    icon: Code2,
    accent: "blue",
  },
];

const rightServices: Service[] = [
  {
    title: "Cloud Solutions",
    description: "Scalable, secure infrastructure for growing businesses.",
    icon: Cloud,
    accent: "blue",
  },
  {
    title: "Data & Analytics",
    description: "Turn your data into meaningful insights and real growth.",
    icon: BarChart3,
    accent: "cyan",
  },
  {
    title: "Digital Products",
    description: "From idea to launch — we design and build products people love.",
    icon: Box,
    accent: "orange",
  },
  {
    title: "API & Integrations",
    description: "Connect the tools and data your business already relies on.",
    icon: Network,
    accent: "cyan",
  },
];

const accentStyles = {
  blue: {
    icon: "bg-blue-100/80 text-[#147CF5] shadow-[0_8px_24px_rgba(20,124,245,0.16)]",
    dot: "bg-[#1683FB] ring-blue-100",
    line: "stroke-[#4A9EFF]",
  },
  orange: {
    icon: "bg-orange-100/80 text-[#FF7A1A] shadow-[0_8px_24px_rgba(255,122,26,0.15)]",
    dot: "bg-[#FF8A2A] ring-orange-100",
    line: "stroke-[#FFB069]",
  },
  violet: {
    icon: "bg-violet-100/80 text-[#6A5CFF] shadow-[0_8px_24px_rgba(106,92,255,0.16)]",
    dot: "bg-[#6A5CFF] ring-violet-100",
    line: "stroke-[#8D82FF]",
  },
  cyan: {
    icon: "bg-cyan-100/80 text-[#0CBFE4] shadow-[0_8px_24px_rgba(12,191,228,0.16)]",
    dot: "bg-[#10CBE7] ring-cyan-100",
    line: "stroke-[#54D8EF]",
  },
};

function ServiceCard({ service, side }: { service: Service; side: "left" | "right" }) {
  const Icon = service.icon;
  const accent = accentStyles[service.accent];

  return (
    <a
      href="#inquiry"
      className="service-card-3d group relative flex min-h-[92px] items-center gap-4 rounded-[30px] border border-white/90 bg-white/80 px-4 py-3 text-left shadow-[0_16px_34px_rgba(49,70,99,0.10),0_2px_8px_rgba(49,70,99,0.03)] backdrop-blur-md transition duration-300 hover:bg-white hover:shadow-[0_20px_40px_rgba(49,70,99,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#147CF5] sm:px-5"
      aria-label={`Explore ${service.title}`}
    >
      <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${accent.icon}`}>
        <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={2.15} />
      </span>
      <span className="min-w-0 pr-8">
        <span className="block text-[15px] font-bold tracking-[-0.035em] text-[#101217] sm:text-base">
          {service.title}
        </span>
        <span className="mt-1 block max-w-[170px] text-[12px] leading-[1.34] text-[#707887] sm:text-[12.5px]">
          {service.description}
        </span>
      </span>
      <span className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7E8EA] bg-white/80 text-[#3C4350] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#101217] group-hover:text-white">
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
      </span>
      <span
        aria-hidden="true"
        className={`absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full ring-4 sm:block ${accent.dot} ${
          side === "left" ? "-right-[10px]" : "-left-[10px]"
        }`}
      />
    </a>
  );
}

function OrbitalCore() {
  return (
    <div className="relative mx-auto h-[270px] w-[270px] sm:h-[335px] sm:w-[335px] lg:h-[380px] lg:w-[380px]">
      <div className="orb-float absolute inset-0">
        <div className="absolute inset-[10%] rounded-full border border-white/90 bg-white/50 shadow-[inset_0_0_45px_rgba(255,255,255,.98),0_18px_50px_rgba(70,128,185,.14)] backdrop-blur-[2px]" />
        <div className="absolute inset-[18%] rounded-full border border-white/90 bg-[radial-gradient(circle_at_35%_28%,#ffffff_0%,#edf6ff_38%,#b9dbfb_74%,#eef8ff_100%)] shadow-[inset_-12px_-14px_28px_rgba(68,132,211,.20),inset_10px_10px_25px_rgba(255,255,255,.95),0_0_34px_rgba(66,141,247,.18)]" />
        <div className="orb-ring-one absolute left-[5%] top-[37%] h-[28%] w-[90%] rounded-[50%] border-[4px] border-white/80 shadow-[0_7px_15px_rgba(38,82,139,.12),inset_0_0_8px_rgba(85,151,238,.20)]" />
        <div className="orb-ring-two absolute left-[30%] top-[8%] h-[84%] w-[40%] rounded-[50%] border border-blue-100/80" />
      </div>
      <div className="absolute left-[31%] top-[31%] flex h-[38%] w-[38%] items-center justify-center rounded-full border border-white/90 bg-[radial-gradient(circle_at_35%_30%,white_0%,#deefff_43%,#8bc4ff_100%)] shadow-[0_0_28px_rgba(26,135,255,.42),inset_0_0_14px_rgba(255,255,255,.9)]">
        <Image src="/whitesea-logo.png" alt="WhiteSea Labs" width={104} height={104} className="h-[70%] w-[70%] object-contain" unoptimized />
      </div>
      <div className="absolute -bottom-2 left-1/2 h-4 w-[66%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(49,96,152,.28),transparent_70%)] blur-sm" />
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#FCFBF8] py-16 sm:py-20 lg:min-h-[780px] lg:py-10"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_48%,rgba(197,224,250,.42),transparent_23%),radial-gradient(ellipse_at_7%_46%,rgba(255,231,203,.35),transparent_18%),radial-gradient(ellipse_at_94%_44%,rgba(210,237,255,.46),transparent_20%)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-[46%] -z-10 h-[300px] w-[650px] -translate-x-1/2 rounded-full bg-sky-100/40 blur-3xl" />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <header className="mx-auto max-w-[720px] text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E8E8E7] bg-white/80 px-3 py-1.5 text-[9px] font-bold tracking-[0.34em] text-[#68707C] shadow-[0_4px_14px_rgba(38,49,70,.05)]">
            <span className="h-2 w-2 rounded-full bg-[#1683FB] shadow-[0_0_0_4px_rgba(22,131,251,.10)]" />
            WHAT WE BUILD
          </p>
          <h2 id="services-heading" className="mt-5 font-brand text-[42px] font-bold leading-[0.96] tracking-[-0.064em] text-[#07090D] sm:text-[58px] lg:text-[65px]">
            Technology that moves
            <span className="block">your business <span className="text-[#73757B]">forward.</span></span>
          </h2>
          <p className="mx-auto mt-4 max-w-[570px] text-[15px] leading-[1.45] text-[#737B89] sm:text-[16px]">
            From intelligent automation to custom software, we build digital systems designed around the way your business actually works.
          </p>
        </header>

        <div className="relative mx-auto mt-8 grid max-w-[1120px] grid-cols-1 gap-4 lg:mt-2 lg:block lg:h-[470px]">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1120 470" fill="none" preserveAspectRatio="none">
            <path d="M263 90C329 87 328 121 404 139" className="stroke-[#FFB069]" strokeWidth="1.2" />
            <path d="M263 218C332 218 343 158 411 155" className="stroke-[#4A9EFF]" strokeWidth="1.2" />
            <path d="M263 346C333 343 349 259 410 246" className="stroke-[#8D82FF]" strokeWidth="1.2" />
            <path d="M263 424C335 421 367 332 427 294" className="stroke-[#4A9EFF]" strokeWidth="1.2" />
            <path d="M857 80C799 77 782 121 717 137" className="stroke-[#4A9EFF]" strokeWidth="1.2" />
            <path d="M857 208C792 207 778 189 713 191" className="stroke-[#54D8EF]" strokeWidth="1.2" />
            <path d="M857 336C792 336 773 264 708 247" className="stroke-[#FFB069]" strokeWidth="1.2" />
            <path d="M857 424C790 421 756 332 695 294" className="stroke-[#54D8EF]" strokeWidth="1.2" />
            <circle cx="404" cy="139" r="4" fill="#E8F5FF" stroke="#fff" strokeWidth="2" />
            <circle cx="411" cy="155" r="4" fill="#1683FB" stroke="#fff" strokeWidth="2" />
            <circle cx="410" cy="246" r="4" fill="#6A5CFF" stroke="#fff" strokeWidth="2" />
            <circle cx="427" cy="294" r="4" fill="#1683FB" stroke="#fff" strokeWidth="2" />
            <circle cx="717" cy="137" r="4" fill="#1683FB" stroke="#fff" strokeWidth="2" />
            <circle cx="713" cy="191" r="4" fill="#10CBE7" stroke="#fff" strokeWidth="2" />
            <circle cx="708" cy="247" r="4" fill="#FF8A2A" stroke="#fff" strokeWidth="2" />
            <circle cx="695" cy="294" r="4" fill="#10CBE7" stroke="#fff" strokeWidth="2" />
          </svg>

          <div className="order-2 grid gap-4 sm:grid-cols-2 lg:absolute lg:left-0 lg:top-[10px] lg:w-[265px] lg:grid-cols-1 lg:gap-5">
            {leftServices.map((service) => <ServiceCard key={service.title} service={service} side="left" />)}
          </div>

          <div className="order-1 flex items-center justify-center py-1 lg:absolute lg:left-1/2 lg:top-[35px] lg:-translate-x-1/2 lg:py-0">
            <OrbitalCore />
          </div>

          <div className="order-3 grid gap-4 sm:grid-cols-2 lg:absolute lg:right-0 lg:top-[10px] lg:w-[265px] lg:grid-cols-1 lg:gap-5">
            {rightServices.map((service) => <ServiceCard key={service.title} service={service} side="right" />)}
          </div>
        </div>

        <div className="mt-8 flex justify-center lg:-mt-2">
          <div className="flex items-center gap-3 rounded-full border border-white/90 bg-white/70 py-2 pl-5 pr-2 shadow-[0_10px_28px_rgba(42,58,79,.08)] backdrop-blur-md">
            <span className="hidden text-sm text-[#747C89] sm:inline">Have something in mind?</span>
            <a href="#inquiry" className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#141821] px-5 text-sm font-semibold text-white shadow-[0_8px_15px_rgba(17,23,34,.24)] transition hover:-translate-y-0.5 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#147CF5]">
              Let&apos;s build it
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
