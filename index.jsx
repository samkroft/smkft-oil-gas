import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Competencies", "Experience", "Education"];

const COMPETENCIES = [
  { icon: "⚙️", title: "Mechanical Physics", desc: "Advanced understanding of rotational dynamics, torque application, and kinematic linkages in drilling assemblies." },
  { icon: "💧", title: "Hydraulics & Systems", desc: "Proficient in the mechanics of Hydraulic Power Units (HPUs), pressure differentials, and fluid flow control." },
  { icon: "🏗️", title: "Rig Operations", desc: "Hands-on experience with casing components, hoisting systems, and maintenance of hydraulically activated tools." },
  { icon: "🗺️", title: "Subsurface Interpretation", desc: "Skilled in seismic data interpretation, well-log analysis (GR, resistivity, SP, density/neutron), formation evaluation, aquifer characterisation, and fracture zone mapping." },
  { icon: "🔧", title: "Precision Tooling", desc: "Expert use of hand tools and measurement instruments to ensure mechanical tolerances and thread integrity." },
  { icon: "📊", title: "Data Analysis", desc: "Advanced proficiency in Python and SQL for mechanical and geophysical data analysis; experienced with resistivity surveying and well-log software." },
];

const EXPERIENCE = [
  {
    role: "Infrastructure Operations Analyst",
    company: "Drahnox Unified Limited",
    location: "Lagos, Nigeria",
    period: "April 2025 – Present",
    color: "#0EA5E9",
    bullets: [
      { label: "Mechanical Systems Oversight", text: "Applied advanced mechanical aptitude to manage and monitor drilling rig components for large-scale construction piling projects, ensuring mechanical integrity across all phases." },
      { label: "Hydraulic Operations", text: "Operated and troubleshot hydraulically activated equipment, ensuring seamless energy transfer and operational uptime for heavy-duty piling rigs." },
      { label: "Rigging & Maintenance", text: "Executed rigging up and rigging down of various rig components, performing routine maintenance to prevent mechanical fatigue and extend equipment service life." },
      { label: "Subsurface & Geotechnical Support", text: "Applied subsurface interpretation skills to review borehole logs and geotechnical reports, supporting informed decisions on pile placement and formation competence." },
      { label: "Logistics & Procurement", text: "Renegotiated vendor contracts for mechanical parts, achieving an 18% reduction in project costs through improved supply chain efficiency." },
      { label: "Safety Leadership", text: "Enforced strict site-specific QHSSE protocols and Life Saving Rules, maintaining a hazard-free work environment during complex drilling maneuvers." },
    ],
  },
  {
    role: "Geophysicist — Field Research",
    company: "Ministry of Water Resources, Delta State",
    location: "Delta State, Nigeria",
    period: "June 2021 – August 2021",
    color: "#10B981",
    bullets: [
      { label: "Theoretical Application", text: "Utilised principles of fluid mechanics and geology to optimise borehole siting, contributing to a 45% increase in successful water strikes across surveyed communities." },
      { label: "Subsurface Interpretation", text: "Interpreted resistivity well logs and geophysical survey datasets to map subsurface fracture zones, aquifer horizons, and formation boundaries." },
      { label: "Formation Evaluation", text: "Conducted qualitative and quantitative analysis of SP, resistivity, and self-potential log responses to characterise aquifer lithology, porosity trends, and fluid content." },
      { label: "Tubular Handling", text: "Assisted in the handling and installation of casing strings and screens, ensuring structural integrity during drilling and completion phases." },
      { label: "Data Integration", text: "Combined geophysical resistivity data with mechanical drilling logs to produce actionable subsurface maps informing borehole completion strategy." },
    ],
  },
];

const STAT_CARDS = [
  { value: "18%", label: "Cost Reduction Achieved" },
  { value: "45%", label: "Increase in Water Strikes" },
  { value: "4+", label: "Years Field Experience" },
  { value: "2", label: "Industry Sectors" },
];

function useIntersect(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ id, children, className = "" }) {
  const [ref, visible] = useIntersect();
  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </section>
  );
}

function CompetencyCard({ icon, title, desc, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        animationDelay: `${index * 80}ms`,
        border: "1px solid",
        borderColor: hovered ? "#0EA5E9" : "rgba(255,255,255,0.08)",
        background: hovered ? "rgba(14,165,233,0.06)" : "rgba(255,255,255,0.03)",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
      className="rounded-2xl p-6 cursor-default"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-white font-semibold text-base mb-2 tracking-tight">{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{desc}</p>
    </div>
  );
}

export default function Portfolio() {
  const [visitCount, setVisitCount] = useState(null);
  const [activeSection, setActiveSection] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    async function recordVisit() {
      try {
        const res = await window.storage.get("portfolio_visits", true);
        const current = res ? parseInt(res.value) || 0 : 0;
        const next = current + 1;
        await window.storage.set("portfolio_visits", String(next), true);
        setVisitCount(next);
      } catch {
        try {
          await window.storage.set("portfolio_visits", "1", true);
          setVisitCount(1);
        } catch {
          setVisitCount("—");
        }
      }
    }
    recordVisit();
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.getElementById(l));
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.4 });
    sections.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setImgSrc(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ background: "#070B14", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: "white", minHeight: "100vh" }}>

      {/* Ambient background orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 600, height: 600, background: "radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "-15%", width: 500, height: 500, background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", top: "50%", left: "40%", width: 400, height: 400, background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)", borderRadius: "50%" }} />
      </div>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(7,11,20,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between" style={{ height: 64 }}>
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.03em", color: "#0EA5E9" }}>[NAME]</span>
          <div className="hidden md:flex gap-1">
            {NAV_LINKS.map(l => (
              <button
                key={l}
                onClick={() => scrollTo(l)}
                style={{
                  background: activeSection === l ? "rgba(14,165,233,0.12)" : "transparent",
                  color: activeSection === l ? "#0EA5E9" : "rgba(255,255,255,0.55)",
                  border: "none", cursor: "pointer",
                  padding: "6px 16px", borderRadius: 8,
                  fontSize: 14, fontWeight: 500, transition: "all 0.2s"
                }}
              >{l}</button>
            ))}
          </div>
          <button onClick={() => setMenuOpen(o => !o)} className="md:hidden" style={{ background: "transparent", border: "none", color: "white", fontSize: 22, cursor: "pointer" }}>☰</button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-4 flex flex-col gap-2">
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => scrollTo(l)} style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.7)", textAlign: "left", fontSize: 15, cursor: "pointer", padding: "6px 0" }}>{l}</button>
            ))}
          </div>
        )}
      </nav>

      <div className="max-w-5xl mx-auto px-6" style={{ position: "relative", zIndex: 1 }}>

        {/* HERO */}
        <section id="About" className="pt-24 pb-20 flex flex-col md:flex-row items-center gap-12">
          {/* Photo placeholder */}
          <div className="flex-shrink-0 flex flex-col items-center gap-3">
            <div
              onClick={() => fileRef.current.click()}
              style={{
                width: 180, height: 180, borderRadius: "50%",
                border: "2px dashed rgba(14,165,233,0.5)",
                background: imgSrc ? "transparent" : "rgba(14,165,233,0.06)",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                cursor: "pointer", overflow: "hidden", position: "relative",
                transition: "border-color 0.2s"
              }}
            >
              {imgSrc
                ? <img src={imgSrc} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : <>
                  <span style={{ fontSize: 36, marginBottom: 6, opacity: 0.4 }}>📷</span>
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", textAlign: "center", padding: "0 12px" }}>Click to add your photo</span>
                </>
              }
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
            {imgSrc && (
              <button onClick={() => fileRef.current.click()} style={{ fontSize: 11, color: "#0EA5E9", background: "transparent", border: "none", cursor: "pointer" }}>Change photo</button>
            )}
          </div>

          {/* Hero text */}
          <div>
            <div style={{ display: "inline-block", background: "rgba(14,165,233,0.12)", color: "#38BDF8", fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", padding: "4px 14px", borderRadius: 999, marginBottom: 20, textTransform: "uppercase" }}>
              Geoscientist &amp; Infrastructure Analyst
            </div>
            <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.08, margin: "0 0 18px" }}>
              <span style={{ color: "white" }}>[NAME]</span>
            </h1>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", lineHeight: 1.75, maxWidth: 560, margin: "0 0 28px" }}>
              Results-driven Geoscientist with a rigorous foundation in Applied Physics and classical mechanics. Expert in subsurface interpretation, hydraulic systems, and rig operations — bridging theoretical physics with hands-on field execution.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:xyz@gmail.com" style={{ background: "#0EA5E9", color: "white", padding: "10px 22px", borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: "none", transition: "opacity 0.2s" }}
                onMouseEnter={e => e.target.style.opacity = "0.85"} onMouseLeave={e => e.target.style.opacity = "1"}>
                📧 Get in touch
              </a>
              <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
                📍 Lagos, Nigeria
              </span>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {STAT_CARDS.map(({ value, label }) => (
            <div key={label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "20px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#0EA5E9", letterSpacing: "-0.03em" }}>{value}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4, lineHeight: 1.4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* COMPETENCIES */}
        <Section id="Competencies" className="mb-24">
          <div className="mb-10">
            <p style={{ fontSize: 12, color: "#0EA5E9", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>What I bring</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Technical Core Competencies</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPETENCIES.map((c, i) => <CompetencyCard key={c.title} {...c} index={i} />)}
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="Experience" className="mb-24">
          <div className="mb-10">
            <p style={{ fontSize: 12, color: "#10B981", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>Career</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Professional Experience</h2>
          </div>
          <div className="flex flex-col gap-8">
            {EXPERIENCE.map((job) => (
              <div key={job.role} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "28px 28px", borderLeft: `3px solid ${job.color}` }}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: "white", margin: "0 0 4px", letterSpacing: "-0.02em" }}>{job.role}</h3>
                    <p style={{ margin: 0, fontSize: 14, color: job.color, fontWeight: 600 }}>{job.company}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 13, color: "rgba(255,255,255,0.35)" }}>{job.location}</p>
                  </div>
                  <span style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: 600, padding: "5px 14px", borderRadius: 999, whiteSpace: "nowrap" }}>{job.period}</span>
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                  {job.bullets.map(b => (
                    <li key={b.label} style={{ display: "flex", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.65 }}>
                      <span style={{ color: job.color, marginTop: 2, flexShrink: 0 }}>›</span>
                      <span><span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>{b.label}: </span>{b.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section id="Education" className="mb-24">
          <div className="mb-10">
            <p style={{ fontSize: 12, color: "#A78BFA", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>Background</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Education &amp; Development</h2>
          </div>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "28px", borderLeft: "3px solid #A78BFA" }}>
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "white", margin: "0 0 4px", letterSpacing: "-0.02em" }}>B.Sc. Geology — Applied Geophysics / Physics &amp; Petroleum</h3>
                <p style={{ margin: 0, fontSize: 14, color: "#A78BFA", fontWeight: 600 }}>University of Nigeria, Nsukka</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: "Technical Training", text: "Advanced proficiency in Python and SQL for mechanical and geophysical data analysis; Cisco/CCNA network operations training." },
                { label: "Field Training", text: "Intensive geological fieldwork, subsurface data collection, and community liaison management in the Nko and Ofat regions, Delta State." },
              ].map(b => (
                <div key={b.label} style={{ display: "flex", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.65 }}>
                  <span style={{ color: "#A78BFA", marginTop: 2 }}>›</span>
                  <span><span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>{b.label}: </span>{b.text}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "rgba(7,11,20,0.95)", position: "relative", zIndex: 1 }}>
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#0EA5E9", letterSpacing: "-0.02em" }}>[NAME]</p>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "rgba(255,255,255,0.35)" }}>Geoscientist &amp; Infrastructure Operations Analyst</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "12px 20px" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981", boxShadow: "0 0 8px #10B981", animation: "pulse 2s infinite" }} />
            <div>
              <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Profile Visits</p>
              <p style={{ margin: "2px 0 0", fontSize: 22, fontWeight: 800, color: "white", letterSpacing: "-0.03em" }}>
                {visitCount === null ? "—" : Number(visitCount).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "12px 24px", textAlign: "center" }}>
          <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.2)" }}>© {new Date().getFullYear()} [NAME] · Lagos, Nigeria · xyz@gmail.com</p>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #070B14; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
      `}</style>
    </div>
  );
}
