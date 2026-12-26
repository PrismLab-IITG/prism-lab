import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Shield, Lock, Cpu, Globe, RefreshCw, Network, ArrowRight, Phone, Mail, Zap, ChevronRight, User, Calendar, MapPin, Clock } from "lucide-react";
import { director, phd, projectStaff, sciAdmin, mtech, interns, alumni, researchAreas, fundedProjects, publications, infrastructure, newsItems, wcscs2027 } from "./data";
import { PageHeader, Footer } from "./Layout";

const iconMap = {
  network: <Network size={18} color="var(--accent)"/>,
  shield: <Shield size={18} color="var(--accent)"/>,
  cpu: <Cpu size={18} color="var(--accent)"/>,
  zap: <Zap size={18} color="var(--accent)"/>,
  lock: <Lock size={18} color="var(--accent)"/>,
  refresh: <RefreshCw size={18} color="var(--accent)"/>,
};

/* ─── Person Card — LARGER ─── */
function PersonCard({ person }) {
  const isPlaceholder = person.placeholder || !person.name;
  return (
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
      {/* Photo box — taller */}
      <div style={{ width: "100%", aspectRatio: "3/3.5", background: "var(--bg-secondary)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {!isPlaceholder && person.photo ? (
          <img src={person.photo} alt={person.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} onError={e => { e.target.style.display = "none"; }} />
        ) : (
          <User size={52} color="var(--text-faint)" />
        )}
      </div>
      {/* Info */}
      <div style={{ padding: "16px 16px 14px" }}>
        {isPlaceholder ? (
          <div style={{ fontSize: 13, color: "var(--text-faint)", fontStyle: "italic" }}>To be added</div>
        ) : (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.3 }}>{person.name}</span>
              {person.batch && <span style={{ fontSize: 10, background: "rgba(74,222,128,0.15)", color: "var(--accent)", padding: "2px 7px", borderRadius: 5, fontWeight: 600, flexShrink: 0, marginLeft: 6, whiteSpace: "nowrap" }}>{person.batch}</span>}
            </div>
            {person.role && !person.batch && <div style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600, marginBottom: 4 }}>{person.role}</div>}
            {person.affiliation && <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 3, lineHeight: 1.45 }}>{person.affiliation}</p>}
            {person.prev && <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3, fontStyle: "italic", lineHeight: 1.4 }}>{person.prev}</p>}
            {person.topic && <p style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 5, lineHeight: 1.4 }}>{person.topic}</p>}
            {person.homeInstitution && <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>🏫 {person.homeInstitution}</p>}
            {person.period && <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>📅 {person.period}</p>}
            {person.email
              ? <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 4 }}><Mail size={11} color="var(--text-faint)" /><span style={{ fontSize: 11, color: "var(--text-muted)", wordBreak: "break-all" }}>{person.email}</span></div>
              : <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 4 }}><Mail size={11} color="var(--text-faint)" /><span style={{ fontSize: 11, color: "var(--text-faint)", fontStyle: "italic" }}>—</span></div>
            }
          </>
        )}
      </div>
    </div>
  );
}

/* ─── People Section Group ─── */
function PeopleGroup({ title, count, children }) {
  return (
    <div style={{ marginBottom: 52 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22, paddingBottom: 12, borderBottom: "1px solid var(--border-light)" }}>
        <ChevronRight size={18} color="var(--accent)" />
        <span style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>{title}</span>
        {count !== undefined && <span style={{ fontSize: 12, background: "rgba(74,222,128,0.12)", color: "var(--accent)", padding: "2px 10px", borderRadius: 12, fontWeight: 600 }}>{count}</span>}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {children}
      </div>
    </div>
  );
}

/* ─── Tag ─── */
function Tag({ children, accent }) {
  return (
    <span style={{ fontSize: 12, padding: "3px 10px", border: `1px solid ${accent ? "rgba(74,222,128,0.25)" : "var(--border)"}`, borderRadius: 12, color: accent ? "var(--accent)" : "var(--tag-color)", background: accent ? "rgba(74,222,128,0.08)" : "var(--tag-bg)" }}>
      {children}
    </span>
  );
}


/* ─── Animated Count Stat ─── */
function CountStat({ end, suffix, label, index }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = end / steps;
          let current = 0;
          const delay = index * 150;
          setTimeout(() => {
            const timer = setInterval(() => {
              current += increment;
              if (current >= end) {
                setCount(end);
                clearInterval(timer);
              } else {
                setCount(Math.floor(current));
              }
            }, duration / steps);
          }, delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, index]);

  return (
    <div
      ref={ref}
      style={{
        textAlign: "center",
        padding: "24px 16px",
        borderRight: index === 3 ? "none" : "1px solid var(--border-light)",
      }}
    >
      <div style={{
        fontSize: 60,
        fontWeight: 800,
        color: "var(--text-primary)",
        lineHeight: 1,
        fontVariantNumeric: "tabular-nums",
      }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: 15, color: "var(--text-muted)", marginTop: 12, letterSpacing: "0.02em" }}>
        {label}
      </div>
    </div>
  );
}

/* ════════════════════ HOME PAGE ════════════════════ */
export function HomePage() {
  return (
    <>
      {/* ── Hero with video background ── */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 72, position: "relative", overflow: "hidden", background: "#050d1a" }}>

        {/* VIDEO BACKGROUND — place your .mp4 file as public/hero-bg.mp4 */}
        <video
          autoPlay muted loop playsInline
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.55, zIndex: 0 }}
          onError={e => e.target.style.display = "none"}
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Overlay gradient on top of video */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,13,26,0.3) 0%, rgba(5,13,26,0.6) 100%)", zIndex: 1 }} />

        {/* Fallback circuit grid (shows when no video) */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(59,130,246,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.07) 1px,transparent 1px)", backgroundSize: "60px 60px", zIndex: 0 }} />

        {/* Circuit dots */}
        {[{top:"18%",left:"3%"},{top:"28%",left:"12%"},{top:"55%",left:"4%"},{top:"22%",right:"4%"},{top:"38%",right:"3%"},{top:"62%",right:"8%"},{top:"72%",left:"18%"},{top:"70%",right:"5%"}].map((p,i) => (
          <div key={i} style={{ position:"absolute", width:7, height:7, borderRadius:"50%", background:"rgba(100,160,255,0.6)", boxShadow:"0 0 10px rgba(100,160,255,0.8)", zIndex: 2, ...p }} />
        ))}

        {/* Hero content */}
        <div style={{ position: "relative", zIndex: 3, display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
          {/* IIT badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid rgba(74,222,128,0.4)", borderRadius: 50, padding: "6px 20px", fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", color: "#4ade80", textTransform: "uppercase", marginBottom: 40 }}>
            IIT Guwahati · Department of CSE
          </div>

          {/* PRISM — full page width */}
          <h1 style={{
            fontSize: "clamp(250px, 30vw, 450px)",
            fontWeight: 900,
            color: "white",
            lineHeight: 0.85,
            letterSpacing: "-0.02em",
            textAlign: "center",
            marginBottom: 48,
            width: "100%",
            padding: "0 16px",
          }}>
            PRISM
          </h1>

          <p style={{ fontSize: 24, color: "rgba(255,255,255,0.85)", marginBottom: 12, textAlign: "center", fontWeight: 400 }}>
            Power-aware Resilient Intelligent Secure Machines
          </p>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 52, textAlign: "center", maxWidth: 500, lineHeight: 1.7 }}>
            Designing intelligent, secure, and energy-aware systems for the next generation of computing
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <Link to="/research" style={{ background: "#4ade80", color: "#0a1628", fontWeight: 700, fontSize: 16, padding: "14px 28px", borderRadius: 50, textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
              Explore Research <ArrowRight size={18} />
            </Link>
            <Link to="/publications" style={{ background: "transparent", color: "white", fontWeight: 500, fontSize: 16, padding: "14px 28px", borderRadius: 50, border: "1px solid rgba(255,255,255,0.3)", textDecoration: "none" }}>
              View Publications
            </Link>
          </div>
        </div>
      </section>

      {/* Stats — full width, animated */}
      <div style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-light)", borderBottom: "1px solid var(--border-light)", padding: "48px 0" }}>
        <div style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
          {[
            { end: 20, suffix: "+", label: "Publications" },
            { end: 5,  suffix: "+", label: "Researchers" },
            { end: 3,  suffix: "",  label: "Active Projects" },
            { end: 2,  suffix: "",  label: "Patent Filed" },
          ].map((s, i) => (
            <CountStat key={s.label} end={s.end} suffix={s.suffix} label={s.label} index={i} />
          ))}
        </div>
      </div>

      {/* About + Research Areas */}
      <section style={{ background: "var(--bg-primary)", padding: "88px 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 600, color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>
              <span style={{ width: 28, height: 1, background: "var(--accent)", display: "block" }} /> About the Lab
            </div>
            <h2 style={{ fontSize: 38, fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.15, marginBottom: 28 }}>Advancing Secure Systems Research</h2>
            {[
              "PRISM Lab focuses on the design of next-generation computing systems that are energy-efficient, secure, resilient, and intelligent by construction. We conduct research at the intersection of computer architecture, embedded systems, reconfigurable computing, AI acceleration, edge intelligence, hardware security, and cyber-physical systems.",
              "Our work aims to develop computing platforms that efficiently support modern AI workloads while ensuring robustness against failures, attacks, and real-world deployment constraints. We explore innovations across the full system stack from hardware architecture and compiler support to secure deployment, intelligent sensing, and trustworthy edge AI.",
              "The broader vision of PRISM Lab is to enable sustainable, dependable, and secure intelligent machines for applications in healthcare, agriculture, autonomous systems, IoT, cybersecurity, and next-generation AI infrastructure."
            ].map((p, i) => <p key={i} style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.85, textAlign: "justify", marginBottom: 18 }}>{p}</p>)}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 12, fontWeight: 600, color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 22 }}>
              <span style={{ width: 28, height: 1, background: "var(--accent)", display: "block" }} /> Our Research Areas <span style={{ width: 28, height: 1, background: "var(--accent)", display: "block" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {researchAreas.map(a => (
                <div key={a.title} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(74,222,128,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{iconMap[a.icon]}</div>
                  <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>{a.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Director */}
      <section style={{ background: "var(--section-alt)", padding: "88px 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 12, fontWeight: 600, color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 14 }}>
            <span style={{ width: 28, height: 1, background: "var(--accent)", display: "block" }} /> Principal Investigator <span style={{ width: 28, height: 1, background: "var(--accent)", display: "block" }} />
          </div>
          <h2 style={{ fontSize: 44, fontWeight: 700, color: "var(--text-primary)", textAlign: "center", marginBottom: 52 }}>Lab Director</h2>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 18, padding: "44px 52px", display: "flex", gap: 44, maxWidth: 960, margin: "0 auto" }}>
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: 160, height: 190, borderRadius: 14, overflow: "hidden", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {director.photo ? <img src={director.photo} alt={director.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }} /> : <User size={60} color="var(--text-faint)" />}
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 26, fontWeight: 700, color: "var(--text-primary)", marginBottom: 5 }}>{director.name}</h3>
              <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 4 }}>{director.role}</p>
              <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 20 }}>{director.dept}</p>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.85, marginBottom: 20, textAlign: "justify" }}>{director.bio}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 22 }}>
                {director.tags.map(t => <Tag key={t}>{t}</Tag>)}
              </div>
              <div style={{ display: "flex", gap: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}><Phone size={14} color="#ef4444" /><span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{director.phone}</span></div>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}><Mail size={14} color="var(--text-muted)" /><span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{director.email}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News preview */}
      <section style={{ background: "var(--bg-primary)", padding: "72px 32px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Current Updates</div>
              <h2 style={{ fontSize: 30, fontWeight: 700, color: "var(--text-primary)" }}>News &amp; Announcements</h2>
            </div>
            <Link to="/news" style={{ fontSize: 14, color: "var(--text-muted)", border: "1px solid var(--border)", borderRadius: 7, padding: "7px 15px", textDecoration: "none" }}>All News →</Link>
          </div>

          {newsItems[0] && (
            <div style={{ marginBottom: 18, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
              {newsItems[0].image && (
                <div style={{ width: "100%", background: "#050b18" }}>
                  <img
                    src={newsItems[0].image}
                    alt={newsItems[0].title}
                    style={{ display: "block", width: "100%", height: "auto", objectFit: "contain" }}
                  />
                </div>
              )}
              <div style={{ padding: "20px 24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <Cpu size={13} color="var(--text-muted)" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{newsItems[0].type}</span>
                  <span style={{ fontSize: 12, color: "var(--text-faint)" }}>• {newsItems[0].displayDate || newsItems[0].date}</span>
                </div>

                {newsItems[0].pageLink ? (
                  <Link
                    to={newsItems[0].pageLink}
                    style={{ textDecoration: "none", color: "inherit", display: "block" }}
                  >
                    <p style={{ fontSize: 17, fontWeight: 600, color: "var(--text-primary)", marginBottom: 10, lineHeight: 1.5 }}>
                      {newsItems[0].title}
                    </p>
                  </Link>
                ) : newsItems[0].link ? (
                  <a
                    href={newsItems[0].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none", color: "inherit", display: "block" }}
                  >
                    <p style={{ fontSize: 17, fontWeight: 600, color: "var(--text-primary)", marginBottom: 10, lineHeight: 1.5 }}>
                      {newsItems[0].title}
                    </p>
                  </a>
                ) : (
                  <p style={{ fontSize: 17, fontWeight: 600, color: "var(--text-primary)", marginBottom: 10, lineHeight: 1.5 }}>
                    {newsItems[0].title}
                  </p>
                )}

                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>{newsItems[0].desc}</p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                    {newsItems[0].tags.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>

                  {newsItems[0].pageLink ? (
                    <Link
                      to={newsItems[0].pageLink}
                      style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)", textDecoration: "none" }}
                    >
                      Go to Conference Website →
                    </Link>
                  ) : newsItems[0].link && (
                    <a
                      href={newsItems[0].link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)", textDecoration: "none" }}
                    >
                      Go to Conference Website →
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {newsItems.slice(1, 3).map((item, i) => (
            <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px 24px", display: "flex", gap: 20, marginBottom: 12 }}>
              <div style={{ flexShrink: 0, minWidth: 32 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", lineHeight: 1 }}>{item.date.split(" ")[0]}</div>
                <div style={{ fontSize: 11, color: "var(--text-faint)" }}>{item.date.split(" ")[1]}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--accent)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em" }}>{item.type}</div>
                <p style={{ fontSize: 15, fontWeight: 500, color: "var(--text-primary)", marginBottom: 10, lineHeight: 1.5 }}>{item.title}</p>
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                  {item.tags.map(t => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join */}
      <div style={{ background: "linear-gradient(135deg,#0d1a35 0%,#0a1628 100%)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "72px 32px", textAlign: "center" }}>
        <h2 style={{ fontSize: 32, fontWeight: 700, color: "white", marginBottom: 14 }}>Join the PRISM Family</h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 36, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7 }}>
          We welcome motivated students from CSE, ECE, and EEE backgrounds. Openings available for B.Tech projects, M.Tech theses, and PhD positions.
        </p>
      </div>

      <Footer />
    </>
  );
}

/* ════════════════════ LAB DIRECTOR PAGE ════════════════════ */
export function LabDirectorPage() {
  return (
    <>
      <PageHeader label="Principal Investigator" title="Lab Director" />
      <section style={{ background: "var(--bg-primary)", padding: "68px 32px", minHeight: "60vh" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 18, padding: "48px 52px", display: "flex", gap: 44 }}>
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: 170, height: 200, borderRadius: 14, overflow: "hidden", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {director.photo ? <img src={director.photo} alt={director.name} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }} /> : <User size={64} color="var(--text-faint)" />}
              </div>
              <p style={{ fontSize: 11, color: "var(--text-faint)", textAlign: "center", marginTop: 8, fontStyle: "italic" }}>Photo coming soon</p>
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 30, fontWeight: 700, color: "var(--text-primary)", marginBottom: 6 }}>{director.name}</h2>
              <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 5 }}>{director.role}</p>
              <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 22 }}>{director.dept}</p>
              <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.85, marginBottom: 24, textAlign: "justify" }}>{director.bio}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginBottom: 24 }}>
                {director.tags.map(t => <Tag key={t}>{t}</Tag>)}
              </div>
              <div style={{ display: "flex", gap: 32 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Phone size={15} color="#ef4444" /><span style={{ fontSize: 15, color: "var(--text-secondary)" }}>{director.phone}</span></div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Mail size={15} color="var(--text-muted)" /><span style={{ fontSize: 15, color: "var(--text-secondary)" }}>{director.email}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ════════════════════ STUDENTS PAGE ════════════════════ */
export function StudentsPage() {
  return (
    <>
      <PageHeader label="People" title="Current Students" subtitle="Our talented team of researchers driving innovation in cybersecurity and secure systems design." />
      <section style={{ background: "var(--bg-primary)", padding: "64px 32px", minHeight: "60vh" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <PeopleGroup title="PhD Scholars" count={phd.length}>
            {phd.map(p => <PersonCard key={p.name} person={p} />)}
          </PeopleGroup>
          <PeopleGroup title="Project Staff" count={projectStaff.filter(p => !p.placeholder).length}>
            {projectStaff.map((p, i) => <PersonCard key={p.name || i} person={p} />)}
          </PeopleGroup>
          <PeopleGroup title="Scientific Administrative Assistants" count={sciAdmin.filter(p => !p.placeholder).length}>
            {sciAdmin.map((p, i) => <PersonCard key={i} person={p} />)}
          </PeopleGroup>
          <PeopleGroup title="M.Tech Students" count={mtech.length}>
            {mtech.map(p => <PersonCard key={p.name} person={p} />)}
          </PeopleGroup>
          <PeopleGroup title="Interns" count={interns.length}>
            {interns.map(p => <PersonCard key={p.name} person={p} />)}
          </PeopleGroup>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ════════════════════ ALUMNI PAGE ════════════════════ */
export function AlumniPage() {
  return (
    <>
      <PageHeader label="Alumni" title="Alumni Network" subtitle="PRISM Lab alumni information will be updated as students graduate." />
      <section style={{ background: "var(--bg-primary)", padding: "64px 32px", minHeight: "60vh" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {alumni.map((p, i) => <PersonCard key={i} person={p} />)}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ════════════════════ INFRASTRUCTURE PAGE ════════════════════ */
export function InfrastructurePage() {
  return (
    <>
      <PageHeader label="Facilities" title="Infrastructure" subtitle="State-of-the-art research infrastructure enabling cutting-edge work in hardware security, cryptography, and cybersecurity." />
      <section style={{ background: "var(--bg-primary)", padding: "64px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 64 }}>
            {infrastructure.map(item => (
              <div key={item.title} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: "26px 28px" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--accent)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 12 }}>{item.category}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 12 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 16, textAlign: "justify" }}>{item.desc}</p>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                  {item.tools.map(t => (
                    <li key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-muted)" }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />{t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <h2 style={{ fontSize: 30, fontWeight: 700, color: "var(--text-primary)", marginBottom: 14 }}>Access &amp; Collaboration</h2>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", marginBottom: 28, maxWidth: 520, margin: "0 auto 28px", lineHeight: 1.7 }}>PRISM Lab infrastructure is available to all lab members and affiliated researchers. For equipment access or collaborative research opportunities, please contact the lab.</p>
            {/* <button style={{ background: "var(--accent)", color: "#0a1628", fontWeight: 700, fontSize: 15, padding: "13px 28px", borderRadius: 50, border: "none", cursor: "pointer" }}>Request Access</button> */}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ════════════════════ RESEARCH PAGE ════════════════════ */
export function ResearchPage() {
  return (
    <>
      <PageHeader label="Research & Innovation" title="Research" subtitle="Our research spans the full spectrum of secure systems — from silicon-level hardware to application-layer protocols." />
      <section style={{ background: "var(--bg-primary)", padding: "64px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 64 }}>
            {researchAreas.map(area => (
              <div key={area.title} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: "26px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(74,222,128,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>{iconMap[area.icon]}</div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>{area.title}</h3>
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 16, textAlign: "justify" }}>{area.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {area.tags.map(t => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <h2 style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)", marginBottom: 10 }}>Funded Projects &amp; Collaborations</h2>
            <p style={{ fontSize: 15, color: "var(--text-muted)", marginBottom: 36 }}>Our research is supported by prestigious national and international funding agencies and industry partners.</p>
          </div>
          <div style={{ maxWidth: 620, margin: "0 auto" }}>
            {fundedProjects.map(p => (
              <div key={p.title} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: "26px 28px" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", marginBottom: 10 }}>{p.funder}</div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 10, lineHeight: 1.7 }}>{p.title}</p>
                <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>Project No: {p.projectNo}</p>
                <span style={{ background: "var(--accent)", color: "#0a1628", fontSize: 13, fontWeight: 700, padding: "5px 14px", borderRadius: 20 }}>{p.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ════════════════════ PUBLICATIONS PAGE ════════════════════ */
export function PublicationsPage() {
  const [filter, setFilter] = useState("All Publications");
  const filters = ["All Publications","Journal Publications","Conference Publications","Workshop Publications", "Patents"];
  const filtered = filter === "All Publications" ? publications : publications.filter(p => {
    if (filter === "Journal Publications") return p.type === "Journal";
    if (filter === "Conference Publications") return p.type === "Conference";
    if (filter === "Patents") return p.type === "Patents";
    return p.type === "Workshop";
  });
  const years = [...new Set(filtered.map(p => p.year))].sort((a,b) => b-a);

  return (
    <>
      <PageHeader label="Research Output" title="Publications" subtitle="Peer-reviewed papers published in top venues in security, cryptography, and systems research." />
      <section style={{ background: "var(--bg-primary)", padding: "48px 32px" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 40, flexWrap: "wrap", justifyContent: "center" }}>
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ fontSize: 13, fontWeight: 500, padding: "8px 18px", borderRadius: 22, border: "none", cursor: "pointer", background: filter === f ? "var(--accent)" : "var(--bg-card)", color: filter === f ? "#0a1628" : "var(--text-secondary)", fontFamily: "Inter, sans-serif", border: "1px solid var(--border)" }}>{f}</button>
            ))}
          </div>
          {years.map(year => {
            const pubs = filtered.filter(p => p.year === year);
            return (
              <div key={year} style={{ marginBottom: 44 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
                  <h3 style={{ fontSize: 26, fontWeight: 700, color: "var(--text-primary)" }}>{year}</h3>
                  <span style={{ fontSize: 13, color: "var(--text-faint)" }}>{pubs.length} paper{pubs.length !== 1 ? "s" : ""}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {pubs.map((pub, i) => (
                    <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px 22px", display: "flex", gap: 18 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                        <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 700 }}>{pub.type === "Journal" ? "J" : pub.type === "Patents" ? "P" : "C"}</span>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 14, marginBottom: 5 }}>
                          <h4 style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.5 }}>{pub.title}</h4>
                          <Tag accent={pub.type === "Journal"}>{pub.type}</Tag>
                        </div>
                        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 5 }}>{pub.authors}</p>
                        <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5, marginBottom: pub.doi ? 9 : 0 }}>{pub.venue}</p>
                        {pub.doi && <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "var(--accent)", textDecoration: "none" }}>↗ DOI: {pub.doi}</a>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ════════════════════ NEWS PAGE ════════════════════ */
export function NewsPage() {
  return (
    <>
      <PageHeader
        label="Latest Updates"
        title="News & Events"
        subtitle="Stay updated on our latest research milestones, awards, events, and lab announcements."
      />

      <section
        style={{
          background: "var(--bg-primary)",
          padding: "64px 32px"
        }}
      >
        <div
          style={{
            maxWidth: 920,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 16
          }}
        >
          {newsItems.map((item, i) => (
            <div
              key={i}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                overflow: "hidden"
              }}
            >

              {/* Poster / News Image */}
              {item.image && (
                <div
                  style={{
                    width: "100%",
                    background: "#050b18",
                    padding: 0
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      objectFit: "contain"
                    }}
                  />
                </div>
              )}

              {/* News Content */}
              <div style={{ padding: "24px 28px" }}>

                {/* Date */}
                <div
                  style={{
                    fontSize: 13,
                    color: "var(--text-faint)",
                    marginBottom: 8
                  }}
                >
                  📅 {item.date}
                </div>

                {/* Type */}
                {item.type && (
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--accent)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: 10
                    }}
                  >
                    {item.type}
                  </div>
                )}

                {/* Title */}
                <h3
                  style={{
                    fontSize: 17,
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    marginBottom: 12,
                    lineHeight: 1.5
                  }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--text-secondary)",
                    lineHeight: 1.8,
                    marginBottom: 16
                  }}
                >
                  {item.desc}
                </p>

                {/* Tags */}
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap"
                  }}
                >
                  {item.tags.map(t => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>

                {/* Link / CTA */}
                {item.pageLink ? (
                  <Link
                    to={item.pageLink}
                    style={{ display: "inline-block", marginTop: 16, fontSize: 14, fontWeight: 600, color: "var(--accent)", textDecoration: "none" }}
                  >
                    Go to Conference Website →
                  </Link>
                ) : item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "inline-block", marginTop: 16, fontSize: 14, fontWeight: 600, color: "var(--accent)", textDecoration: "none" }}
                  >
                    Visit Website →
                  </a>
                )}
              </div>

              {/* YouTube Video */}
              {item.youtube && (
                <div
                  style={{
                    position: "relative",
                    paddingBottom: "42%",
                    background: "#000"
                  }}
                >
                  <iframe
                    src={item.youtube}
                    title={item.title}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: "none"
                    }}
                    allowFullScreen
                  />
                </div>
              )}

            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
/* ════════════════════ GALLERY PAGE ════════════════════ */
export function GalleryPage() {
  return (
    <>
      <PageHeader label="Gallery" title="Life at PRISM Lab" subtitle="Moments from our research, events, and team activities." />
      <section style={{ background: "var(--bg-primary)", padding: "64px 32px", minHeight: "50vh" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {["IIT Guwahati Campus","Team Meet","Academic Visit","Lab Setup","Conference","Research Work"].map(label => (
              <div key={label} style={{ aspectRatio: "16/10", borderRadius: 12, background: "var(--bg-card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 14, color: "var(--text-faint)" }}>{label}</span>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontSize: 14, color: "var(--text-faint)", marginTop: 28 }}>No images in this category yet.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ════════════════════ WCSCS 2027 CONFERENCE PAGE ════════════════════ */
/* Brochure theme: deep navy (#15294B / #0C1A33) + gold (#D6B263) + light blue-grey panels */
const WC = {
  navy900: "#0C1A33",
  navy: "#15294B",
  navy700: "#1C2538",
  navyCard: "#1E3157",
  gold: "#D6B263",
  goldDark: "#A9852F",
  light: "#EDF2F7",
  lightBorder: "#D9DEE8",
  textDark: "#1C2538",
  muted: "#5B6478",
  white: "#FFFFFF",
};

const wcscsAnim = `
@keyframes wcFadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
@keyframes wcDrawLine { from { width: 0; } to { width: 96px; } }
@keyframes wcFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
@keyframes wcGradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes wcPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(214,178,99,0.55); } 50% { box-shadow: 0 0 0 14px rgba(214,178,99,0); } }
@keyframes wcShimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
@keyframes wcFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes wcScrollDot { 0% { transform: translateY(-14px); } 50% { transform: translateY(42px); } 100% { transform: translateY(-14px); } }
.wc-card { transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s, border-color 0.35s; }
.wc-card:hover { transform: translateY(-8px); box-shadow: 0 18px 40px -18px rgba(12,26,51,0.45); border-color: ${WC.gold} !important; }
.wc-btn-primary { transition: transform 0.25s, box-shadow 0.25s; }
.wc-btn-primary:hover { transform: translateY(-2px) scale(1.03); box-shadow: 0 12px 28px -8px rgba(214,178,99,0.7); }
.wc-btn-ghost { transition: background 0.25s, border-color 0.25s, transform 0.25s; }
.wc-btn-ghost:hover { background: rgba(255,255,255,0.12); border-color: ${WC.gold}; transform: translateY(-2px); }
.wc-title-shimmer { background: linear-gradient(100deg, #FFFFFF 30%, ${WC.gold} 50%, #FFFFFF 70%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: wcShimmer 5.5s linear infinite; }
.wc-poster-wrap { transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s; }
.wc-poster-wrap:hover { transform: translateY(-6px) scale(1.01); box-shadow: 0 30px 60px -24px rgba(12,26,51,0.55); }
.wc-partner { position: relative; overflow: hidden; transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s; }
.wc-partner:hover { transform: translateY(-8px); box-shadow: 0 24px 50px -22px rgba(12,26,51,0.4); }
.wc-partner img { transition: transform 0.5s cubic-bezier(0.22,1,0.36,1); }
.wc-partner:hover img { transform: scale(1.04); }
.wc-speaker { transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s, border-color 0.4s; }
.wc-speaker:hover { transform: translateY(-10px); box-shadow: 0 24px 46px -20px rgba(12,26,51,0.55); }
.wc-speaker-ring { position: relative; width: 104px; height: 104px; border-radius: 50%; margin: 0 auto 16px; padding: 4px; background: linear-gradient(135deg, ${WC.gold}, ${WC.goldDark}); transition: transform 0.4s ease, box-shadow 0.4s ease; }
.wc-speaker:hover .wc-speaker-ring { transform: scale(1.06); box-shadow: 0 0 0 6px rgba(214,178,99,0.22); }
.wc-speaker-photo { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; filter: saturate(0.92) contrast(1.02); transition: transform 0.5s cubic-bezier(0.22,1,0.36,1), filter 0.5s ease; }
.wc-speaker:hover .wc-speaker-photo { transform: scale(1.1); filter: saturate(1.12) contrast(1.05); }
.wc-speaker-badge { position: absolute; bottom: 2px; right: 2px; width: 26px; height: 26px; border-radius: 50%; background: ${WC.gold}; display: flex; align-items: center; justify-content: center; opacity: 0; transform: scale(0.6); transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1); border: 2px solid #fff; }
.wc-speaker:hover .wc-speaker-badge { opacity: 1; transform: scale(1); }
.wc-theme-ico { transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), background 0.35s; }
.wc-card:hover .wc-theme-ico { transform: rotate(-8deg) scale(1.12); background: rgba(214,178,99,0.28) !important; }
@media (max-width: 920px) {
  .wc-hero-split { grid-template-columns: 1fr !important; }
  .wc-hero-img { min-height: 42vh !important; }
  .wc-hero-pad { padding: 56px 28px !important; }
}
@media (max-width: 820px) {
  .wc-hero-title { font-size: 56px !important; }
  .wc-grid-2 { grid-template-columns: 1fr !important; }
  .wc-grid-4 { grid-template-columns: 1fr 1fr !important; }
  .wc-themes { grid-template-columns: 1fr !important; }
}
@media (prefers-reduced-motion: reduce) {
  .wc-title-shimmer { animation: none; }
  .wc-hero-bg { transform: none !important; }
}
`;

/* Scroll progress bar */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return <div style={{ position: "fixed", top: 0, left: 0, height: 3, width: `${p * 100}%`, background: `linear-gradient(90deg, ${WC.goldDark}, ${WC.gold})`, zIndex: 2000, boxShadow: `0 0 10px rgba(214,178,99,0.6)`, transition: "width 0.08s linear" }} />;
}

/* Hero building parallax layer */
/* Scroll-driven navy duotone that fades back to full colour as you scroll */
function useScrollTint() {
  const tintRef = useRef(null);
  const imgRef = useRef(null);
  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight || 1;
        const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.75)));
        if (tintRef.current) tintRef.current.style.opacity = String(1 - p);
        if (imgRef.current) imgRef.current.style.transform = `scale(${1.06 - p * 0.06})`;
        raf = null;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return [tintRef, imgRef];
}

/* Scroll-reveal wrapper with direction */
function Reveal({ children, delay = 0, dir = "up", style }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const hidden = { up: "translateY(34px)", left: "translateX(-46px)", right: "translateX(46px)", scale: "scale(0.9)" }[dir] || "translateY(34px)";
  return (
    <div ref={ref} style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : hidden, transition: `opacity 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}ms`, willChange: "opacity, transform", ...style }}>
      {children}
    </div>
  );
}

function WCLabel({ children, onDark }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 12, fontWeight: 700, color: WC.gold, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 22 }}>
      <span style={{ width: 30, height: 2, background: WC.gold, display: "block" }} /> {children} <span style={{ width: 30, height: 2, background: WC.gold, display: "block" }} />
    </div>
  );
}

export function WCSCS2027Page() {
  const c = wcscs2027;
  const [tintRef, heroImgRef] = useScrollTint();
  const goldIcon = {
    shield: <Shield size={22} color={WC.gold} />,
    lock: <Lock size={22} color={WC.gold} />,
    cpu: <Cpu size={22} color={WC.gold} />,
    network: <Network size={22} color={WC.gold} />,
  };
  return (
    <>
      <style>{wcscsAnim}</style>
      <ScrollProgress />

      {/* ───── Hero: split — building (left) · conference (right) ───── */}
      <section className="wc-hero-split" style={{ position: "relative", minHeight: "100vh", display: "grid", gridTemplateColumns: "1.05fr 0.95fr" }}>
        {/* LEFT — building photo with navy duotone that fades to colour on scroll */}
        <div className="wc-hero-img" style={{ position: "relative", overflow: "hidden", isolation: "isolate", minHeight: "60vh", background: WC.navy900 }}>
          <img ref={heroImgRef} src={c.heroImg} alt="Indian Institute of Technology Guwahati" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.06)", willChange: "transform" }} />
          {/* navy duotone overlay (opacity driven by scroll) */}
          <div ref={tintRef} style={{ position: "absolute", inset: 0, background: WC.navy, mixBlendMode: "color", opacity: 1, transition: "opacity 0.25s linear", pointerEvents: "none" }} />
          {/* subtle depth + darken toward the seam */}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, rgba(8,18,38,0.25) 0%, transparent 35%, transparent 70%, rgba(12,26,51,0.55) 100%)`, zIndex: 2, pointerEvents: "none" }} />
          {/* caption chip over the photo */}
          <div style={{ position: "absolute", left: 28, bottom: 26, zIndex: 3, display: "flex", alignItems: "center", gap: 10, fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.92)", background: "rgba(8,18,38,0.55)", border: "1px solid rgba(255,255,255,0.18)", backdropFilter: "blur(6px)", padding: "9px 16px", borderRadius: 50 }}>
            <MapPin size={14} color={WC.gold} /> IIT Guwahati, Assam
          </div>
          {/* corner bracket */}
          <div style={{ position: "absolute", top: 26, left: 26, width: 44, height: 44, borderLeft: `2px solid ${WC.gold}`, borderTop: `2px solid ${WC.gold}`, opacity: 0.8, zIndex: 3 }} />
        </div>

        {/* RIGHT — conference identity on navy */}
        <div className="wc-hero-pad" style={{ position: "relative", overflow: "hidden", background: `linear-gradient(160deg, ${WC.navy900} 0%, ${WC.navy} 60%, #1b3763 100%)`, display: "flex", flexDirection: "column", justifyContent: "center", padding: "96px 60px" }}>
          {/* soft gold glow */}
          <div style={{ position: "absolute", top: "-10%", right: "-10%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(214,178,99,0.16), transparent 70%)", animation: "wcFloat 11s ease-in-out infinite", pointerEvents: "none" }} />
          {/* gold seam line */}
          <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: `linear-gradient(${WC.gold}, ${WC.goldDark})` }} />
          {/* corner bracket */}
          <div style={{ position: "absolute", bottom: 26, right: 26, width: 44, height: 44, borderRight: `2px solid ${WC.gold}`, borderBottom: `2px solid ${WC.gold}`, opacity: 0.8 }} />

          <div style={{ position: "relative", zIndex: 1, maxWidth: 560 }}>
            <div style={{ opacity: 0, animation: "wcFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.05s forwards", fontSize: 12.5, fontWeight: 600, color: WC.gold, letterSpacing: "0.28em", textTransform: "uppercase", marginBottom: 22 }}>{c.tagline}</div>
            <h1 className="wc-hero-title" style={{ opacity: 0, animation: "wcFadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.16s forwards", fontSize: 92, fontWeight: 800, lineHeight: 0.88, letterSpacing: "-0.035em", margin: "0 0 18px", color: "white" }}>
              WCSCS<br /><span style={{ fontWeight: 300, color: "rgba(255,255,255,0.92)" }}>20</span><span style={{ color: WC.gold }}>27</span>
            </h1>
            <div style={{ height: 4, borderRadius: 2, background: WC.gold, marginBottom: 24, animation: "wcDrawLine 0.9s cubic-bezier(0.22,1,0.36,1) 0.7s both" }} />
            <p style={{ opacity: 0, animation: "wcFadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.3s forwards", fontSize: 20, color: "rgba(255,255,255,0.9)", lineHeight: 1.45, margin: "0 0 30px", fontWeight: 300 }}>{c.title}</p>
            <div style={{ opacity: 0, animation: "wcFadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.42s forwards", display: "flex", flexDirection: "column", gap: 12, marginBottom: 36, color: "rgba(255,255,255,0.92)", fontSize: 15, fontWeight: 500 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 11 }}><Calendar size={17} color={WC.gold} /> {c.dates}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 11 }}><Clock size={17} color={WC.gold} /> Two-Day Technical Workshop</span>
            </div>
            <div style={{ opacity: 0, animation: "wcFadeUp 0.85s cubic-bezier(0.22,1,0.36,1) 0.54s forwards", display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 28 }}>
              <a className="wc-btn-primary" href={c.registrationLink} target="_blank" rel="noopener noreferrer" style={{ background: WC.gold, color: WC.navy900, fontWeight: 700, fontSize: 15, letterSpacing: "0.02em", padding: "16px 32px", borderRadius: 4, textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
                Register Now <ArrowRight size={17} />
              </a>
              <a className="wc-btn-ghost" href={c.brochure} target="_blank" rel="noopener noreferrer" style={{ background: "transparent", color: "white", fontWeight: 600, fontSize: 15, letterSpacing: "0.02em", padding: "16px 32px", borderRadius: 4, border: "1px solid rgba(255,255,255,0.45)", textDecoration: "none" }}>
                Download Brochure
              </a>
            </div>
            <div style={{ opacity: 0, animation: "wcFadeIn 0.9s ease 0.8s forwards", fontSize: 13, color: "rgba(255,255,255,0.62)", letterSpacing: "0.02em" }}>
              Organised by <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600 }}>PRISM Lab &amp; NGS Lab</span>, Dept. of CSE, IIT Guwahati
            </div>
          </div>
        </div>
      </section>

      {/* ───── Partners (Organised + Sponsored) ───── */}
      <section style={{ background: WC.white, padding: "80px 32px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <Reveal><WCLabel>Partners &amp; Collaborators</WCLabel></Reveal>
          <div className="wc-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 20 }}>
            <Reveal dir="left">
              <div className="wc-partner" style={{ background: WC.light, border: `1px solid ${WC.lightBorder}`, borderTop: `4px solid ${WC.gold}`, borderRadius: 16, padding: "30px 28px", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={c.logosOrg} alt="Organised by IIT Guwahati, PRISM Lab and NGS Lab" style={{ width: "100%", maxWidth: 440, display: "block" }} />
              </div>
            </Reveal>
            <Reveal dir="right">
              <div className="wc-partner" style={{ background: WC.light, border: `1px solid ${WC.lightBorder}`, borderTop: `4px solid ${WC.gold}`, borderRadius: 16, padding: "30px 28px", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={c.logosSpon} alt="Sponsored by Ministry of Electronics and IT, ANRF and ISEA" style={{ width: "100%", maxWidth: 440, display: "block" }} />
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p style={{ textAlign: "center", fontSize: 13.5, color: WC.muted, marginTop: 26 }}>Department of Computer Science and Engineering, Indian Institute of Technology Guwahati</p>
          </Reveal>
        </div>
      </section>

      {/* ───── Technical Themes ───── */}
      <section style={{ background: WC.light, padding: "84px 32px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Reveal><WCLabel>Technical Themes</WCLabel></Reveal>
          <div className="wc-themes" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18, marginTop: 24 }}>
            {c.themes.map((t, i) => (
              <Reveal key={t.title} delay={i * 110} dir={i % 2 === 0 ? "left" : "right"}>
                <div className="wc-card" style={{ background: WC.white, border: `1px solid ${WC.lightBorder}`, borderRadius: 14, padding: "26px 28px", display: "flex", alignItems: "center", gap: 18, height: "100%" }}>
                  <div className="wc-theme-ico" style={{ width: 52, height: 52, borderRadius: 13, background: "rgba(214,178,99,0.14)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{goldIcon[t.icon]}</div>
                  <span style={{ fontSize: 17, fontWeight: 600, color: WC.textDark }}>{t.title}</span>
                  <span style={{ marginLeft: "auto", fontSize: 26, fontWeight: 800, color: "rgba(21,41,75,0.08)" }}>0{i + 1}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Speakers ───── */}
      <section style={{ background: WC.navy, padding: "88px 32px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "18%", right: -60, width: 230, height: 230, borderRadius: "50%", background: "radial-gradient(circle, rgba(214,178,99,0.12), transparent 70%)", animation: "wcFloat 10s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "6%", left: -50, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(32,68,150,0.28), transparent 70%)", animation: "wcFloat 13s ease-in-out infinite reverse", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 1120, margin: "0 auto" }}>
          <Reveal><WCLabel onDark>Speakers</WCLabel></Reveal>
          <div className="wc-grid-4" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginTop: 24 }}>
            {c.speakers.map((sp, i) => (
              <Reveal key={sp.name} delay={i * 120} dir="scale">
                <div className="wc-speaker" style={{ background: WC.light, borderTop: `3px solid ${WC.gold}`, border: `1px solid ${WC.lightBorder}`, borderTopWidth: 3, borderRadius: 12, padding: "28px 18px 24px", textAlign: "center", height: "100%" }}>
                  <div className="wc-speaker-ring">
                    <img className="wc-speaker-photo" src={sp.photo} alt={sp.name} loading="lazy" />
                    <span className="wc-speaker-badge"><ChevronRight size={14} color={WC.navy900} /></span>
                  </div>
                  <h4 style={{ fontSize: 16, fontWeight: 700, color: WC.textDark, marginBottom: 8 }}>{sp.name}</h4>
                  <p style={{ fontSize: 12.5, color: WC.muted, lineHeight: 1.5, marginBottom: 4 }}>{sp.role}</p>
                  <p style={{ fontSize: 12.5, color: WC.goldDark, fontWeight: 600, lineHeight: 1.5 }}>{sp.affiliation}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Programme + Participation ───── */}
      <section style={{ background: WC.white, padding: "84px 32px" }}>
        <div className="wc-grid-2" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
          <Reveal dir="left">
            <div style={{ background: WC.light, border: `1px solid ${WC.lightBorder}`, borderRadius: 16, padding: "34px 32px", height: "100%" }}>
              <h3 style={{ fontSize: 24, fontWeight: 700, color: WC.textDark, marginBottom: 22, display: "flex", alignItems: "center", gap: 10 }}><span style={{ width: 22, height: 3, background: WC.gold, display: "block" }} />Workshop Programme</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                {c.programme.map(p => (
                  <li key={p} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 15, color: WC.textDark, lineHeight: 1.6 }}>
                    <span style={{ color: WC.gold, fontWeight: 800, fontSize: 18, lineHeight: 1.2 }}>•</span> {p}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: 13, color: WC.muted, fontStyle: "italic", marginTop: 20 }}>Detailed schedule will be updated soon.</p>
            </div>
          </Reveal>
          <Reveal dir="right">
            <div style={{ background: WC.light, border: `1px solid ${WC.lightBorder}`, borderRadius: 16, padding: "34px 32px", height: "100%" }}>
              <h3 style={{ fontSize: 24, fontWeight: 700, color: WC.textDark, marginBottom: 22, display: "flex", alignItems: "center", gap: 10 }}><span style={{ width: 22, height: 3, background: WC.gold, display: "block" }} />Participation &amp; Registration</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                {c.participation.map(p => (
                  <li key={p} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 15, color: WC.textDark, lineHeight: 1.6 }}>
                    <span style={{ color: WC.gold, fontWeight: 800, fontSize: 18, lineHeight: 1.2 }}>•</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───── Poster + Register (footer CTA with single QR) ───── */}
      <section style={{ background: `linear-gradient(135deg, ${WC.navy900}, ${WC.navy})`, padding: "88px 32px" }}>
        <div className="wc-grid-2" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 52, alignItems: "center" }}>
          <Reveal dir="left">
            <a className="wc-poster-wrap" href={c.brochure} target="_blank" rel="noopener noreferrer" style={{ display: "block", borderRadius: 16, overflow: "hidden", border: `1px solid rgba(214,178,99,0.3)` }}>
              <img src={c.posterPlain} alt={`${c.shortName} brochure`} style={{ width: "100%", display: "block" }} />
            </a>
          </Reveal>
          <Reveal dir="right">
            <div>
              <h3 style={{ fontSize: 36, fontWeight: 800, color: "white", lineHeight: 1.15, marginBottom: 18 }}>Join us at <span style={{ color: WC.gold }}>{c.shortName}</span></h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.82)", lineHeight: 1.85, marginBottom: 30 }}>Secure your spot for two days of expert lectures, technical discussions, and hands-on sessions on the frontiers of cybersecurity and secure computing systems.</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 28 }}>
                <a className="wc-btn-primary" href={c.registrationLink} target="_blank" rel="noopener noreferrer" style={{ background: WC.gold, color: WC.navy900, fontWeight: 700, fontSize: 15, padding: "14px 28px", borderRadius: 50, textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
                  Register Now <ArrowRight size={17} />
                </a>
                <a className="wc-btn-ghost" href={c.brochure} target="_blank" rel="noopener noreferrer" style={{ background: "transparent", color: "white", fontWeight: 500, fontSize: 15, padding: "14px 28px", borderRadius: 50, border: "1px solid rgba(255,255,255,0.35)", textDecoration: "none" }}>
                  Download Brochure
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 18, paddingTop: 22, borderTop: "1px solid rgba(255,255,255,0.14)" }}>
                <a href={c.registrationLink} target="_blank" rel="noopener noreferrer" className="wc-card" style={{ background: "#fff", padding: 8, borderRadius: 12, display: "block", flexShrink: 0, lineHeight: 0 }}>
                  <img src={c.qr} alt="Scan to register for WCSCS 2027" style={{ width: 92, height: 92, display: "block" }} />
                </a>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: WC.gold, textTransform: "uppercase", marginBottom: 7 }}>Scan to Register</div>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.72)", margin: 0, lineHeight: 1.6 }}>
                    Contact: <a href={`mailto:${c.contactEmail}`} style={{ color: WC.gold, textDecoration: "none", fontWeight: 600 }}>{c.contactEmail}</a>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
