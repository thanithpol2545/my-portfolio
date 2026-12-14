import { ArrowUpRight, Award, BrainCircuit, Cpu, Database, Download, Github, GraduationCap, Linkedin, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { CareerTimeline } from "@/components/career-timeline";
import { CompetitionHighlights } from "@/components/competition-highlights";
import { ExpertiseSection } from "@/components/expertise-section";
import { GallerySection } from "@/components/gallery-section";
import { HeroShowcase } from "@/components/hero-showcase";
import { Navbar } from "@/components/navbar";
import { ProjectsSection, type ProjectItem } from "@/components/projects-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { SectionFade } from "@/components/section-fade";

const projects: ProjectItem[] = [
  {
    id: "moon-walk-story",
    title: "Moon Walk — Smart Cane AIoT",
    category: "AIoT & Hardware",
    type: "Featured · 1st Runner Up · AIoT",
    desc: "1st Runner Up at the WellSense AIoT Hackathon (Super AI Engineer S6). A clip-on sensing module turns an ordinary cane or walker into a smart mobility monitor for gait rhythm, balance and weight-support biofeedback.",
    stack: ["Arduino Nano 33 BLE", "LSM9DS1 IMU", "Pressure Sensing", "BLE", "Next.js", "TypeScript", "Supabase"],
    featured: "lead",
    preview: "A clip-on sensor kit that measures gait, balance, and weight support during everyday cane or walker use.",
    proof: "First runner-up at the WellSense AIoT Hackathon.",
    story: [
      { label: "Problem", text: "Make gait rhythm, balance, and weight support measurable during everyday cane or walker use." },
      { label: "System", text: "Clip-on sensing uses an Arduino Nano 33 BLE, an IMU, and pressure sensors. The project stack also includes Next.js and Supabase." },
      { label: "Outcome", text: "Demonstrated at WellSense AIoT Hackathon and placed first runner-up." },
    ],
    cover: { src: "moonwalk-award.jpg", alt: "Moon Walk team holding the WellSense AIoT Hackathon first runner-up award" },
    attachments: [
      { src: "moonwalk-project-2.jpg", title: "System diagram" },
      { src: "moonwalk-project-1.jpg", title: "Project poster" },
    ],
  },
  {
    id: "fahmai-story",
    title: "FahMai Enterprise Data Agent",
    featured: "support",
    preview: "A multimodal enterprise search agent for finding information across a large, mixed-format data lake.",
    contribution: "Engineered agentic retrieval with OCR, hybrid ranking, and LLM guardrails.",
    evidence: { value: "67K+", label: "Files across a 4 GB data lake" },
    category: "AI & LLM",
    type: "Agentic RAG · Super AI S6",
    desc: "Engineered an agentic multimodal RAG system (Trilogy Level 3) over a 4 GB / 67K-file data lake with bank-statement OCR, hybrid BM25 + dense RRF retrieval, and LLM guardrails / prompt-injection defense.",
    stack: ["Python", "PyTorch", "WangchanBERTa", "OpenThaiGPT", "BM25 + RRF", "OCR", "LLM Guardrails"],
    href: "https://github.com/thanithpol2545",
  },
  {
    id: "support-ticket-triage-story",
    title: "Support Ticket Triage Agent",
    featured: "support",
    preview: "A Python CLI that turns Thai and English support conversations into routing decisions and draft replies backed by evidence.",
    category: "AI & LLM",
    type: "Bilingual AI Agent · Support Operations",
    desc: "A Python CLI that triages Thai and English support conversations. The agent retrieves customer history and knowledge-base evidence, then applies routing and escalation rules to produce a structured decision and draft reply.",
    evidence: { value: "20 / 20", label: "Synthetic development cases passed in the repository's evaluation" },
    stack: ["Python", "OpenAI Responses API", "Tool Calling", "pytest"],
    href: "https://github.com/thanithpol2545/support-ticket-triage-agent",
    references: [
      { href: "https://github.com/thanithpol2545/support-ticket-triage-agent/blob/main/docs/architecture.md", label: "System design" },
      { href: "https://github.com/thanithpol2545/support-ticket-triage-agent/blob/main/docs/evaluation-results.md", label: "Evaluation report" },
    ],
  },
  {
    id: "super-ai-individual-hackathon-story",
    ranks: [
      ["Chest Disease Detection", "12th"],
      ["Thai Call Center ASR", "62nd"],
      ["Heart Disease Prediction", "11th"],
      ["Sleep Stage Classification", "104th"],
      ["Thai Math VQA", "29th"],
    ],
    title: "Super AI Engineering Season 6: Individual Hackathon",
    category: "AI & LLM",
    type: "Individual Hackathon · Applied Machine Learning",
    preview: "Five individual challenges spanning medical imaging, Thai speech recognition, tabular prediction, wearable signals, and vision-language reasoning.",
    desc: "The repository groups my solutions for chest X-ray classification, Thai call center transcription, heart disease prediction, sleep stage classification, and Thai math question answering from images.",
    evidence: { value: "18 of 156", label: "Calculated overall rank across five challenges" },
    story: [
      { label: "Overall ranking", text: "I calculated my overall rank locally from the five Kaggle private leaderboards." },
      { label: "Approach", text: "Used EfficientNet-B0 for chest X-rays, Whisper for call center audio, LightGBM and CatBoost for tabular prediction, LightGBM with signal features for sleep stages, and Qwen2.5-VL for Thai math." },
    ],
    stack: ["Python", "PyTorch", "LightGBM", "CatBoost", "Whisper", "Qwen2.5-VL"],
    href: "https://github.com/thanithpol2545/super-ai-engineering-season-6-individual-hackathon",
  },
  {
    id: "hand-assessment-story",
    title: "Hand Assessment AI",
    evidence: { value: "21", label: "Hand landmarks tracked by the assessment" },
    category: "AI & LLM",
    type: "Computer Vision · Healthcare",
    desc: "Video/webcam assessment for elderly rehabilitation. Tracks 21 hand landmarks, extracts speed/accuracy/quality features, compares left/right symmetry and estimates hand dominance and Learned Non-Use risk.",
    stack: ["Python", "OpenCV", "MediaPipe", "NumPy", "SciPy", "scikit-learn", "Streamlit"],
    href: "https://github.com/thanithpol2545/ai-vibe-coding-digital-aiding-4-aging-hackathon",
  },
  {
    id: "solar-filament-story",
    title: "Solar Filament Segmentation",
    category: "AI & LLM",
    type: "Computer Vision · MAGFiLO Challenge 2026",
    desc: "An instance segmentation pipeline for solar filaments in GONG H-alpha observations. A U-Net with an EfficientNet-B0 encoder predicts filament masks and centerlines. Watershed post-processing separates nearby filaments into distinct instances.",
    evidence: { value: "Hα", label: "Solar observations at 2,048 × 2,048 pixels" },
    stack: ["Python", "PyTorch", "U-Net", "EfficientNet-B0", "OpenCV", "COCO"],
    href: "https://github.com/thanithpol2545/Solar-Filament-Segmentation-Challenge-2026",
  },
  {
    id: "hotspots-story",
    title: "Air Pollution & Fire Hotspots Analysis",
    evidence: { value: "2019–24", label: "Thailand fire hotspot and air pollution study period" },
    category: "Data & Engineering",
    type: "Data Science · Research",
    desc: "Thailand spatiotemporal analysis (2019–2024) connecting VIIRS fire hotspots with PM2.5, PM10, CO, NO2, SO2 and O3 using regression modeling, Pearson R, R² and p-values across provinces.",
    stack: ["Python", "Pandas", "SciPy", "scikit-learn", "Excel", "QGIS"],
    href: "https://github.com/thanithpol2545/Combustion-Air-Pollutant-and-Fire-Hotspots-Analysis-in-Thailand",
  },
  {
    id: "nitrification-story",
    title: "Nitrification Dynamics Simulator",
    category: "Data & Engineering",
    type: "Environmental Engineering · Web",
    desc: "Interactive simulation project translating environmental-engineering process equations and biological nitrification dynamics into an accessible web experience.",
    stack: ["Python", "Simulation", "Web", "Environmental Engineering"],
    href: "https://github.com/thanithpol2545/nitrification-dynamics-simulator",
    cover: { src: "nitrification.png", alt: "Nitrification simulator controls and results chart" },
    proof: "Simulator controls and results chart in the case study.",
  },
  {
    id: "nan-flourish-story",
    title: "Nan Flourish — Beyond Seasons",
    category: "AIoT & Hardware",
    type: "Hackathon · Product",
    desc: "Hackathon project focused on building a digital experience around Nan province, connecting technology, local context and user-facing product design.",
    stack: ["Web", "Product Design", "Data", "Hackathon"],
    href: "https://sanae-nan.vercel.app",
    cover: { src: "nan-flourish.png", alt: "Nan Flourish web app" },
    proof: "Live web app and interface screenshot.",
  },
  {
    id: "siam-hack-story",
    title: "Siam Hack 4 Super AI",
    category: "AI & LLM",
    type: "AI · Hackathon",
    desc: "Interactive web application built with Google AI Studio and Gemini during the Siam Hack 4 Super AI hackathon.",
    stack: ["Google AI Studio", "Gemini", "Vite", "React"],
    href: "https://sanae-siam-hack-4-super-ai.vercel.app",
    cover: { src: "siam-hack.png", alt: "Siam Hack 4 Super AI web app" },
    proof: "Live web app and interface screenshot.",
  },
  {
    id: "geoai-smart-farm-story",
    title: "GeoAI Agri Intelligence Platform",
    category: "Data & Engineering",
    type: "Sustainability · Interactive Prototype",
    desc: "A static web prototype that uses simulated data to show how an agricultural planning platform could connect NDVI crop monitoring, land suitability, planting plans, contract farming, and carbon monitoring.",
    evidence: { value: "6 pages", label: "Interactive prototype from landing page to carbon monitoring" },
    stack: ["HTML", "CSS", "JavaScript", "Chart.js"],
    href: "https://github.com/thanithpol2545/smart-farm",
  },
];

const skills = [
  {
    title: "LLM & AI Applications",
    items: ["RAG", "Hybrid Retrieval & Reranking", "Agentic / Tool-Use", "Prompt Engineering", "LLM Guardrails", "Thai NLP", "OCR", "ASR", "VQA"],
  },
  {
    title: "ML & Deep Learning",
    items: ["PyTorch", "Hugging Face", "scikit-learn", "LightGBM", "XGBoost", "Computer Vision", "Medical Imaging", "Time Series", "Fine-tuning"],
  },
  {
    title: "Data Engineering",
    items: ["Python", "SQL", "Pandas", "PySpark", "ETL", "Delta Lake", "Databricks", "Lakeflow Jobs", "Batch & Streaming"],
  },
  {
    title: "Product & Development",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Streamlit", "Power BI", "Git / GitHub", "Docker", "Linux"],
  },
  {
    title: "AIoT & Edge",
    items: ["Arduino Nano 33 BLE", "Arduino UNO Q", "Raspberry Pi", "Jetson Nano", "IMU & Pressure Sensors", "BLE", "Edge AI"],
  },
  {
    title: "Engineering & Sustainability",
    items: ["GHG Protocol", "Scope 1–3", "CFO & CFP", "ESG", "QGIS", "AutoCAD", "Environmental Engineering"],
  },
];

const experiences = [
  {
    period: "Sep 2026 – Present",
    role: "AI Business Architect",
    company: "Intellectual Design Group (IDG)",
    logo: "/logos/idg.png",
    bullets: [
      "Independently designed, developed, and deployed IPACE, an IP intelligence web platform",
      "Built company search, patent/trademark data integration, and industry benchmarking workflows",
      "Developed IP analysis and business matching features to support technology commercialization",
    ],
  },
  {
    period: "Oct – Dec 2025",
    role: "Business Development Associate",
    company: "Zeroboard (Thailand)",
    logo: "/logos/zeroboard.svg",
    bullets: [
      "Supported ESG and carbon accounting projects on a digital platform covering GHG Protocol Scope 1–3, CFO, and CFP",
      "Collected, structured, and analyzed client sustainability data for GHG/ESG reporting and disclosure",
    ],
  },
  {
    period: "Jul – Oct 2025",
    role: "Digital & Sustainability Officer",
    company: "MDT Manufacturing",
    logo: "/logos/mdt.png",
    bullets: [
      "Built a barcode-based web tracking system for medical manufacturing process monitoring",
      "Developed a centralized data pipeline for digital transformation and sustainability reporting (ISO, CFO)",
      "Designed and maintained a real-time KPI monitoring dashboard",
    ],
  },
  {
    period: "Apr – Jun 2024",
    role: "Site Engineer Intern",
    company: "Origin Property PCL",
    logo: "/logos/origin.png",
    bullets: [
      "Project: The Origin Plug & Play Ramintra — coordinated M&E and sanitary subcontractor workflows and interior work",
      "Prepared monthly financial reports and cost analysis for project expenditures",
    ],
  },
  {
    period: "Jul – Nov 2022",
    role: "Research Assistant",
    company: "Faculty of Agriculture, Kasetsart University",
    logo: "/logos/ku.svg",
    bullets: [
      "Project: Indoor Smart Farming (Vajiranusorn Building) — integrated IoT sensor networks measuring soil moisture, pH, NPK, temperature, and humidity",
      "Built a data collection and processing server for real-time sensor analysis",
    ],
  },
];

const credentials = [
  {
    badge: "180 / 10,000+",
    title: "Super AI Engineer Season 6 · AIAT",
    sub: "Selected for the national AI engineering bootcamp",
  },
  {
    badge: "Associate Engineer",
    title: "Council of Engineers Thailand",
    sub: "Environmental Engineering professional license",
  },
];

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-white focus:px-4 focus:py-2">
        Skip to selected work
      </a>
      <ScrollProgress />
      <Navbar />

      <HeroShowcase projectCount={projects.length} />

      <ProjectsSection projects={projects} />

      <section id="about" aria-labelledby="about-heading" className="scroll-mt-16 border-b border-[var(--border)]">
        <SectionFade className="editorial-shell editorial-space editorial-about">
          <figure className="editorial-about-photo">
            <div className="relative aspect-[5/6] sm:aspect-[4/5]">
              <Image
                src="/about-photo.jpg"
                alt="Thanithpol Thiramongkolchai at a Super AI Engineer event"
                fill
                sizes="(min-width: 1280px) 480px, (min-width: 900px) 40vw, 90vw"
                className="object-cover object-[50%_27%]"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs font-medium text-zinc-600">Super AI Engineer Season 6</figcaption>
          </figure>

          <div className="min-w-0">
            <p className="mb-3 text-sm font-semibold text-zinc-600">About me</p>
            <h2 id="about-heading" className="editorial-heading">Engineering mindset. AI toolkit.</h2>
            <p className="mb-6 mt-5 max-w-prose text-base leading-relaxed text-zinc-600 sm:text-lg">
              My career started in environmental engineering and sustainability, then moved into AI/ML, data engineering, and full-stack product building.
            </p>
            <p className="editorial-about-note">
              Understand the domain, structure the data, build the model, and ship it as a reliable product.
            </p>
            <dl className="mt-7 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {[
                { title: "AI Engineering", Icon: BrainCircuit, text: "RAG, hybrid retrieval, reranking, agentic tool-use, guardrails, and multimodal AI." },
                { title: "Data Engineering", Icon: Database, text: "ETL, SQL/PySpark, Delta Lake, Databricks Lakeflow, and scalable pipelines." },
                { title: "AIoT Products", Icon: Cpu, text: "Embedded sensors, edge devices, BLE streaming, and real-time user dashboards." },
              ].map(({ title, Icon, text }) => (
                <div key={title} className="grid gap-1 py-3.5 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-3">
                  <dt className="flex items-center gap-2 text-sm font-bold"><Icon size={16} aria-hidden="true" /> {title}</dt>
                  <dd className="text-sm leading-relaxed text-zinc-600">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </SectionFade>
      </section>

      <ExpertiseSection skills={skills} />
      <CareerTimeline experiences={experiences} />

      <section id="education" aria-labelledby="education-heading" className="scroll-mt-16 border-b border-[var(--border)] bg-[var(--secondary)]">
        <SectionFade className="editorial-shell editorial-space editorial-education-layout">
          <h2 id="education-heading" className="editorial-heading">Education.</h2>
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            <article id="super-ai-season-6" aria-labelledby="super-ai-heading" className="grid scroll-mt-24 grid-cols-[auto_minmax(0,1fr)] gap-3 py-5 sm:gap-5 sm:py-7">
              <Award size={23} aria-hidden="true" />
              <div>
                <h3 id="super-ai-heading" className="text-xl font-bold tracking-tight sm:text-2xl">Super AI Engineer Season 6</h3>
                <ol className="mt-3 divide-y divide-[var(--border)]">
                  <li className="py-2.5 first:pt-0">
                    <p className="text-sm font-semibold">Level 3</p>
                    <p className="text-sm text-zinc-600"><time dateTime="2026-07">Jul 2026</time> – <time dateTime="2026-09">Sep 2026</time> · 3 months</p>
                  </li>
                  <li className="py-2.5">
                    <p className="text-sm font-semibold">Level 2</p>
                    <p className="text-sm text-zinc-600"><time dateTime="2026-04">Apr 2026</time> – <time dateTime="2026-06">Jun 2026</time> · 3 months</p>
                    <p className="text-sm text-zinc-600">Pathum Thani, Thailand</p>
                  </li>
                  <li className="pt-2.5">
                    <p className="text-sm font-semibold">Level 1</p>
                    <p className="text-sm text-zinc-600"><time dateTime="2026-03">Mar 2026</time> – <time dateTime="2026-04">Apr 2026</time> · 2 months</p>
                    <a href="https://github.com/thanithpol2545/-Super-AI-Engineer-S6-FahMai-RAG-Challenge-level-1-" target="_blank" rel="noreferrer" className="editorial-text-link">
                      FahMai RAG Challenge repository <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                </ol>
              </div>
            </article>
            <article className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-5 sm:gap-5 sm:py-7">
              <GraduationCap size={23} aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-zinc-600">Jul 2021 – Apr 2025</p>
                <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">Kasetsart University</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 sm:text-base">Bachelor of Engineering (B.Eng.), Environmental Engineering · GPA 2.9/4.00</p>
                <a href="#experience" className="editorial-text-link">Career timeline <ArrowUpRight size={14} aria-hidden="true" /></a>
              </div>
            </article>
            <article className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-5 sm:gap-5 sm:py-7">
              <Award size={23} aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-zinc-600">Jan 2026</p>
                <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">Gosoft Tech Bootcamp 2026 — Databricks: Data Engineer</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 sm:text-base">
                  End-to-end Data Engineering on Databricks Lakehouse: SQL &amp; PySpark ETL on Delta Lake, Lakeflow batch/streaming ingestion, and DAG workflows.
                </p>
              </div>
            </article>
          </div>
        </SectionFade>
      </section>

      <section id="recognition" aria-labelledby="recognition-heading" className="scroll-mt-16 border-b border-[var(--border)]">
        <SectionFade className="editorial-shell editorial-space editorial-compact-space">
          <div className="mb-7 lg:mb-9">
            <h2 id="recognition-heading" className="editorial-heading max-w-5xl">Awards and credentials.</h2>
          </div>
          <CompetitionHighlights />
          <div className="mt-10 sm:mt-14">
            <h3 className="mb-3 text-xl font-bold tracking-tight sm:text-2xl">Training and professional credentials</h3>
            <ul className="grid min-w-0 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {credentials.map(({ badge, title, sub }) => (
                <li key={badge} className="min-w-0 py-4 sm:py-5 sm:pr-5 sm:nth-2:pl-6">
                  <p className="editorial-subheading">{badge}</p>
                  <h4 className="mt-2 text-base font-bold sm:text-lg">{title}</h4>
                  <p className="mt-1 text-sm text-zinc-600">{sub}</p>
                </li>
              ))}
            </ul>
          </div>
        </SectionFade>
      </section>

      <GallerySection />

      <section id="contact" aria-labelledby="contact-heading" className="editorial-contact scroll-mt-16">
        <SectionFade className="editorial-shell editorial-space">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold text-zinc-300">Contact</p>
              <h2 id="contact-heading" className="editorial-heading max-w-3xl">Let&apos;s connect.</h2>
            </div>
            <div className="max-w-lg lg:justify-self-end">
              <p className="text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
                I&apos;m based in Bangkok and open to roles in AI/ML, data engineering, AI business architecture, and full-stack development. I&apos;d be happy to hear from you by email or on LinkedIn.
              </p>
              <a href="mailto:thanipol2545@gmail.com" className="editorial-action mt-5 bg-white text-zinc-950 hover:bg-zinc-200"><Mail size={16} aria-hidden="true" /> Email me <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-zinc-600 pt-5 sm:mt-14">
            <a href="https://www.linkedin.com/in/thanithpol-thiramongkolchai-2103151a8/" target="_blank" rel="noreferrer" className="editorial-text-link"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
            <a href="https://github.com/thanithpol2545" target="_blank" rel="noreferrer" className="editorial-text-link"><Github size={16} aria-hidden="true" /> GitHub</a>
            <a href="tel:0917594517" className="editorial-text-link"><Phone size={16} aria-hidden="true" /> 091-759-4517</a>
            <a href="/thanithpol-resume.pdf" download="CV_Thanithpol_AI.pdf" className="editorial-text-link"><Download size={16} aria-hidden="true" /> Download résumé</a>
          </div>
        </SectionFade>
      </section>

      <footer className="border-t border-[var(--border)]">
        <div className="editorial-shell flex flex-wrap items-center justify-between gap-2 py-4 text-xs text-zinc-600">
          <p>{`© ${new Date().getFullYear()} Thanithpol Thiramongkolchai`}</p>
          <a href="#top" className="editorial-text-link">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </main>
  );
}
