import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "How It Works", "Startups", "Investors", "Apply"];

const STEPS = [
  { num: "01", icon: "📄", title: "Apply with your pitch deck", desc: "Submit your startup details and pitch deck through our simple application form." },
  { num: "02", icon: "⚡", title: "Get shortlisted by KaroStartup", desc: "Our expert panel reviews applications and selects the most promising startups." },
  { num: "03", icon: "🎤", title: "Pitch live to investors", desc: "Present your business to a curated room of active investors and VCs." },
  { num: "04", icon: "🚀", title: "Raise funding and scale", desc: "Close deals, get mentorship, and unlock the resources to grow your startup." },
];

const CATEGORIES = [
  { icon: "🛍️", label: "D2C Brands" },
  { icon: "💻", label: "SaaS Startups" },
  { icon: "🏭", label: "Manufacturing" },
  { icon: "📱", label: "Consumer Apps" },
  { icon: "🌾", label: "Bharat Startups" },
  { icon: "🏪", label: "MSMEs" },
];

const STARTUPS = [
  { name: "GrainBridge", category: "AgriTech", desc: "Connecting farmers directly to urban consumers, eliminating middlemen across 12 states.", raise: "₹80L", location: "Patna, Bihar", emoji: "🌾" },
  { name: "NariCraft", category: "D2C Brand", desc: "Handcrafted women's apparel celebrating regional Indian textiles with modern silhouettes.", raise: "₹50L", location: "Jaipur, Rajasthan", emoji: "👗" },
  { name: "StackOps", category: "SaaS", desc: "Inventory and billing software built for Tier-2 kirana stores and small retailers.", raise: "₹1.2Cr", location: "Nagpur, Maharashtra", emoji: "💻" },
  { name: "SuryaRoof", category: "CleanTech", desc: "Affordable solar rooftop installation for rural homes with flexible EMI options.", raise: "₹2Cr", location: "Surat, Gujarat", emoji: "☀️" },
  { name: "FreshMandi", category: "Consumer", desc: "Hyperlocal vegetable delivery from farm to doorstep in under 3 hours.", raise: "₹60L", location: "Indore, MP", emoji: "🥦" },
  { name: "KraftBox", category: "Manufacturing", desc: "Eco-friendly packaging solutions for SMEs replacing single-use plastics.", raise: "₹90L", location: "Coimbatore, TN", emoji: "📦" },
];

const INVESTORS = [
  { name: "Arjun Mehta", firm: "Bharat Ventures", focus: "Early Stage", avatar: "AM", hue: 210 },
  { name: "Priya Nair", firm: "Seed Capital India", focus: "D2C & Consumer", avatar: "PN", hue: 230 },
  { name: "Rohan Das", firm: "TechSprint Fund", focus: "SaaS & B2B", avatar: "RD", hue: 200 },
  { name: "Kavita Sharma", firm: "GreenBridge Capital", focus: "CleanTech", avatar: "KS", hue: 220 },
];

const STATS = [
  { value: "5000+", label: "Startup Stories" },
  { value: "2M+", label: "Monthly Readers" },
  { value: "150+", label: "Cities Covered" },
  { value: "500+", label: "Investors Network" },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function AnimSection({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(36px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      ...style
    }}>
      {children}
    </div>
  );
}

export default function KaroPitch() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveStep(s => (s + 1) % STEPS.length), 2800);
    return () => clearInterval(t);
  }, []);

  const isSmall = isMobile;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#060B18", color: "#E8EEF8", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Fraunces:ital,wght@0,700;1,600;1,700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #060B18; }
        ::-webkit-scrollbar-thumb { background: #3B82F6; border-radius: 2px; }
        .btn-p { background: linear-gradient(135deg,#3B82F6,#1D4ED8); color:#fff; border:none; padding:14px 30px; border-radius:50px; font-family:'DM Sans',sans-serif; font-weight:600; font-size:15px; cursor:pointer; transition:all 0.25s; white-space:nowrap; }
        .btn-p:hover { background:linear-gradient(135deg,#60A5FA,#3B82F6); transform:translateY(-2px); box-shadow:0 12px 32px rgba(59,130,246,0.45); }
        .btn-o { background:transparent; color:#E8EEF8; border:1.5px solid rgba(59,130,246,0.4); padding:13px 30px; border-radius:50px; font-family:'DM Sans',sans-serif; font-weight:500; font-size:15px; cursor:pointer; transition:all 0.25s; white-space:nowrap; }
        .btn-o:hover { border-color:#3B82F6; color:#60A5FA; transform:translateY(-2px); background:rgba(59,130,246,0.07); }
        .tag { display:inline-block; background:rgba(59,130,246,0.12); color:#60A5FA; font-size:11px; font-weight:600; letter-spacing:1.5px; text-transform:uppercase; padding:5px 12px; border-radius:20px; border:1px solid rgba(59,130,246,0.25); }
        .gl { background:rgba(255,255,255,0.025); border:1px solid rgba(59,130,246,0.15); border-radius:16px; backdrop-filter:blur(12px); transition:all 0.3s; }
        .gl:hover { background:rgba(59,130,246,0.06); border-color:rgba(59,130,246,0.35); transform:translateY(-4px); box-shadow:0 20px 50px rgba(0,0,0,0.5); }
        .gt { background:linear-gradient(135deg,#60A5FA,#06B6D4); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .sl { font-size:11px; font-weight:600; letter-spacing:2.5px; text-transform:uppercase; color:#60A5FA; margin-bottom:14px; display:block; }
        .dots { background-image:radial-gradient(rgba(59,130,246,0.07) 1px,transparent 1px); background-size:28px 28px; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes pulse { 0%{transform:scale(0.85);opacity:1} 100%{transform:scale(1.7);opacity:0} }
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .mq { display:flex; animation:marquee 24s linear infinite; width:max-content; }
        .noise { position:fixed; inset:0; pointer-events:none; z-index:9999; opacity:0.025; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size:128px; }
        a { text-decoration: none; }
      `}</style>

      <div className="noise" />

      {/* MOBILE MENU OVERLAY */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(6,11,24,0.98)", backdropFilter: "blur(20px)", zIndex: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", color: "#E8EEF8", fontSize: 30, cursor: "pointer", padding: 8 }}>✕</button>
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} onClick={() => setMenuOpen(false)} style={{ fontSize: 26, fontWeight: 600, color: "#E8EEF8", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#60A5FA"} onMouseLeave={e => e.target.style.color = "#E8EEF8"}>{l}</a>
          ))}
          <button className="btn-p" style={{ fontSize: 16, padding: "16px 44px", marginTop: 8 }} onClick={() => setMenuOpen(false)}>Apply Now</button>
        </div>
      )}

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: scrolled ? `12px ${isSmall ? "20px" : "40px"}` : `20px ${isSmall ? "20px" : "40px"}`, background: scrolled ? "rgba(6,11,24,0.93)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(59,130,246,0.1)" : "none", transition: "all 0.35s", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#3B82F6,#06B6D4)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🎤</div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.5px" }}>Karo<span className="gt">Pitch</span></span>
        </div>
        {!isSmall ? (
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} style={{ color: "rgba(232,238,248,0.6)", fontSize: 14, fontWeight: 500, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#60A5FA"} onMouseLeave={e => e.target.style.color = "rgba(232,238,248,0.6)"}>{l}</a>
            ))}
            <button className="btn-p" style={{ padding: "10px 22px", fontSize: 13 }}>Apply Now</button>
          </div>
        ) : (
          <button onClick={() => setMenuOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: 4 }}>
            {[0,1,2].map(i => <span key={i} style={{ display: "block", width: 22, height: 2, background: "#E8EEF8", borderRadius: 2 }} />)}
          </button>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="dots" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 80 }}>
        <div style={{ position: "absolute", top: "10%", right: "-5%", width: isSmall ? 300 : 500, height: isSmall ? 300 : 500, background: "radial-gradient(circle,rgba(59,130,246,0.2) 0%,transparent 65%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", left: "-10%", width: isSmall ? 260 : 400, height: isSmall ? 260 : 400, background: "radial-gradient(circle,rgba(6,182,212,0.12) 0%,transparent 65%)", borderRadius: "50%", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", padding: isSmall ? "50px 20px 70px" : "60px 40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: isSmall ? "1fr" : "1fr 1fr", gap: isSmall ? 40 : 70, alignItems: "center" }}>
            <div>
              <div style={{ marginBottom: 20 }}><span className="tag">🇮🇳 India's Bharat Pitch Platform</span></div>
              <h1 style={{ fontSize: "clamp(36px, 7vw, 70px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-2px", marginBottom: 22 }}>
                Pitch Your Startup<br />to India's{" "}
                <span style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }} className="gt">Top Investors.</span>
              </h1>
              <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(232,238,248,0.6)", lineHeight: 1.75, marginBottom: 36, maxWidth: 460 }}>
                Karo Pitch connects early-stage founders from Tier-2 & Tier-3 cities directly to investors through curated pitch events and a live discovery platform.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: isSmall ? "wrap" : "nowrap", marginBottom: 52 }}>
                <button className="btn-p" style={{ fontSize: 16, padding: "16px 36px", width: isSmall ? "100%" : "auto" }}>Apply to Pitch →</button>
                <button className="btn-o" style={{ fontSize: 16, padding: "15px 36px", width: isSmall ? "100%" : "auto" }}>Explore Startups</button>
              </div>
              <div style={{ display: "flex", gap: isSmall ? 24 : 36, flexWrap: "wrap" }}>
                {[["500+", "Founders Applied"], ["₹12Cr+", "Funding Facilitated"], ["80+", "Investors Onboard"]].map(([v, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 800, letterSpacing: "-1px" }} className="gt">{v}</div>
                    <div style={{ fontSize: 12, color: "rgba(232,238,248,0.4)", marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating card – hidden on mobile */}
            {!isSmall && (
              <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
                <div style={{ position: "relative", width: 360, height: 400 }}>
                  <div className="gl" style={{ padding: 26, position: "relative", zIndex: 2, animation: "float 5s ease-in-out infinite" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                      <div style={{ width: 44, height: 44, background: "linear-gradient(135deg,#3B82F6,#06B6D4)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🚀</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>GrainBridge</div>
                        <div style={{ fontSize: 12, color: "rgba(232,238,248,0.5)" }}>AgriTech · Patna, Bihar</div>
                      </div>
                      <span className="tag" style={{ marginLeft: "auto", fontSize: 10 }}>LIVE</span>
                    </div>
                    <div style={{ fontSize: 13, color: "rgba(232,238,248,0.6)", lineHeight: 1.65, marginBottom: 18 }}>
                      Connecting 50,000+ farmers to urban consumers across 12 states with zero middlemen.
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: "1px solid rgba(59,130,246,0.12)" }}>
                      <div>
                        <div style={{ fontSize: 11, color: "rgba(232,238,248,0.35)" }}>RAISING</div>
                        <div style={{ fontWeight: 800, fontSize: 18 }} className="gt">₹80L</div>
                      </div>
                      <button className="btn-p" style={{ padding: "8px 18px", fontSize: 12 }}>View Pitch</button>
                    </div>
                  </div>
                  <div className="gl" style={{ position: "absolute", bottom: -16, left: -24, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, zIndex: 3 }}>
                    <div style={{ position: "relative", width: 10, height: 10 }}>
                      <div style={{ width: 10, height: 10, background: "#22d3ee", borderRadius: "50%" }} />
                      <div style={{ position: "absolute", inset: 0, background: "rgba(34,211,238,0.4)", borderRadius: "50%", animation: "pulse 1.5s ease-out infinite" }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>4 investors watching</span>
                  </div>
                  <div className="gl" style={{ position: "absolute", top: -18, right: -24, padding: "8px 14px", display: "flex", alignItems: "center", gap: 6, zIndex: 3 }}>
                    {["AM","PN","RD"].map((av,i) => (
                      <div key={av} style={{ width: 26, height: 26, borderRadius: "50%", background: `hsl(${210+i*20},75%,55%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800, marginLeft: i>0?-7:0, border: "2px solid #060B18" }}>{av}</div>
                    ))}
                    <span style={{ fontSize: 11, color: "rgba(232,238,248,0.55)", marginLeft: 4 }}>+81</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ borderTop: "1px solid rgba(59,130,246,0.1)", borderBottom: "1px solid rgba(59,130,246,0.1)", padding: "14px 0", background: "rgba(59,130,246,0.03)", overflow: "hidden" }}>
        <div className="mq">
          {[...Array(2)].map((_,r) => (
            <div key={r} style={{ display: "flex" }}>
              {["D2C Brands","AgriTech","SaaS Startups","MSMEs","CleanTech","Consumer Apps","Manufacturing","FinTech","EdTech","HealthTech"].map(t => (
                <span key={t+r} style={{ padding: "0 28px", fontSize: 13, fontWeight: 500, color: "rgba(232,238,248,0.35)", whiteSpace: "nowrap", borderRight: "1px solid rgba(59,130,246,0.1)", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "#60A5FA" }}>✦</span> {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" style={{ maxWidth: 1200, margin: "0 auto", padding: isSmall ? "80px 20px" : "110px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: isSmall ? "1fr" : "1fr 1fr", gap: isSmall ? 40 : 70, alignItems: "center" }}>
          <AnimSection>
            <span className="sl">About Karo Pitch</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-1.5px", marginBottom: 22 }}>
              The pitch stage that<br /><span className="gt">Bharat deserves.</span>
            </h2>
            <p style={{ fontSize: 16, color: "rgba(232,238,248,0.58)", lineHeight: 1.8, marginBottom: 18 }}>
              Thousands of founders are building extraordinary businesses in India's heartland — but they lack access to the investor rooms where decisions are made.
            </p>
            <p style={{ fontSize: 16, color: "rgba(232,238,248,0.58)", lineHeight: 1.8, marginBottom: 36 }}>
              Karo Pitch breaks down that barrier. We curate structured pitch events where selected startups from across India — especially Tier-2 and Tier-3 cities — present directly to active investors and VCs.
            </p>
            <button className="btn-p">Learn Our Mission →</button>
          </AnimSection>
          <AnimSection delay={140}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { icon: "🏙️", title: "Tier-2 & 3 Focus", desc: "We go beyond metros to find India's real innovators." },
                { icon: "🤝", title: "Curated Matching", desc: "Every pitch is reviewed before it reaches investors." },
                { icon: "📡", title: "Live Pitch Events", desc: "Real-time structured events, not just cold emails." },
                { icon: "🌱", title: "Full Ecosystem", desc: "Mentorship, visibility, and funding all in one place." },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="gl" style={{ padding: 20 }}>
                  <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{title}</div>
                  <div style={{ fontSize: 13, color: "rgba(232,238,248,0.48)", lineHeight: 1.6 }}>{desc}</div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ background: "rgba(59,130,246,0.03)", borderTop: "1px solid rgba(59,130,246,0.1)", borderBottom: "1px solid rgba(59,130,246,0.1)", padding: isSmall ? "80px 20px" : "110px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <span className="sl" style={{ textAlign: "center" }}>The Process</span>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, letterSpacing: "-1.5px" }}>
                From idea to <span className="gt">funded startup</span> — 4 steps
              </h2>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: isSmall ? "1fr 1fr" : "repeat(4,1fr)", gap: 14 }}>
            {STEPS.map((s, i) => (
              <AnimSection key={s.num} delay={i * 80}>
                <div className="gl" onClick={() => setActiveStep(i)} style={{ padding: 22, cursor: "pointer", height: "100%", borderColor: activeStep === i ? "rgba(59,130,246,0.5)" : undefined, background: activeStep === i ? "rgba(59,130,246,0.08)" : undefined }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: activeStep === i ? "#60A5FA" : "rgba(232,238,248,0.22)", letterSpacing: "2px", marginBottom: 12 }}>STEP {s.num}</div>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 8, lineHeight: 1.4 }}>{s.title}</h3>
                  <p style={{ fontSize: 13, color: "rgba(232,238,248,0.48)", lineHeight: 1.65 }}>{s.desc}</p>
                  {activeStep === i && <div style={{ marginTop: 12, width: 30, height: 3, background: "linear-gradient(90deg,#3B82F6,#06B6D4)", borderRadius: 2 }} />}
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN APPLY */}
      <section id="apply" style={{ maxWidth: 1200, margin: "0 auto", padding: isSmall ? "80px 20px" : "110px 40px" }}>
        <AnimSection>
          <div style={{ textAlign: "center", marginBottom: 50 }}>
            <span className="sl" style={{ textAlign: "center" }}>Who Can Apply</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, letterSpacing: "-1.5px" }}>
              Built for every kind of <span className="gt">Indian founder</span>
            </h2>
          </div>
        </AnimSection>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          {CATEGORIES.map(({ icon, label }, i) => (
            <AnimSection key={label} delay={i * 50}>
              <div className="gl" style={{ padding: "16px 22px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                <span style={{ fontSize: 22 }}>{icon}</span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{label}</span>
              </div>
            </AnimSection>
          ))}
        </div>
        <AnimSection delay={180}>
          <div style={{ textAlign: "center", marginTop: 46 }}>
            <p style={{ color: "rgba(232,238,248,0.4)", marginBottom: 24, fontSize: 14 }}>Pre-revenue to Series A · All sectors · Pan-India</p>
            <button className="btn-p" style={{ fontSize: 15, padding: "15px 36px" }}>Check Eligibility →</button>
          </div>
        </AnimSection>
      </section>

      {/* INVESTORS */}
      <section id="investors" style={{ background: "rgba(59,130,246,0.03)", borderTop: "1px solid rgba(59,130,246,0.1)", borderBottom: "1px solid rgba(59,130,246,0.1)", padding: isSmall ? "80px 20px" : "110px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <span className="sl" style={{ textAlign: "center" }}>Investors</span>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, letterSpacing: "-1.5px", marginBottom: 14 }}>
                Meet investors looking for<br /><span className="gt">India's next big startup.</span>
              </h2>
              <p style={{ fontSize: 16, color: "rgba(232,238,248,0.48)", maxWidth: 500, margin: "0 auto" }}>Our network spans angels, family offices, and institutional VCs — all actively seeking early-stage opportunities.</p>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: isSmall ? "1fr 1fr" : "repeat(4,1fr)", gap: 14, marginBottom: 40 }}>
            {INVESTORS.map((inv, i) => (
              <AnimSection key={inv.name} delay={i * 75}>
                <div className="gl" style={{ padding: 22, textAlign: "center" }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(135deg,hsl(${inv.hue},70%,50%),hsl(${inv.hue+20},80%,65%))`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, margin: "0 auto 12px", border: "3px solid rgba(59,130,246,0.2)" }}>{inv.avatar}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{inv.name}</div>
                  <div style={{ fontSize: 12, color: "#60A5FA", fontWeight: 600, marginBottom: 4 }}>{inv.firm}</div>
                  <div style={{ fontSize: 11, color: "rgba(232,238,248,0.38)" }}>{inv.focus}</div>
                </div>
              </AnimSection>
            ))}
          </div>
          <AnimSection delay={260}>
            <div className="gl" style={{ padding: isSmall ? "24px 20px" : "26px 34px", display: "flex", alignItems: isSmall ? "flex-start" : "center", justifyContent: "space-between", gap: 18, flexDirection: isSmall ? "column" : "row" }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 5 }}>Are you an investor?</div>
                <div style={{ color: "rgba(232,238,248,0.5)", fontSize: 14 }}>Join our curated network and discover India's next breakout startup.</div>
              </div>
              <button className="btn-p" style={{ padding: "13px 26px", width: isSmall ? "100%" : "auto" }}>Partner With Us →</button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* FEATURED STARTUPS */}
      <section id="startups" style={{ maxWidth: 1200, margin: "0 auto", padding: isSmall ? "80px 20px" : "110px 40px" }}>
        <AnimSection>
          <div style={{ display: "flex", alignItems: isSmall ? "flex-start" : "flex-end", justifyContent: "space-between", marginBottom: 44, flexDirection: isSmall ? "column" : "row", gap: 16 }}>
            <div>
              <span className="sl">Featured Startups</span>
              <h2 style={{ fontSize: "clamp(26px, 4vw, 46px)", fontWeight: 800, letterSpacing: "-1.5px" }}>
                Startups pitching <span className="gt">this season</span>
              </h2>
            </div>
            <button className="btn-o" style={{ fontSize: 13 }}>View All →</button>
          </div>
        </AnimSection>
        <div style={{ display: "grid", gridTemplateColumns: isSmall ? "1fr" : "repeat(3,1fr)", gap: 16 }}>
          {STARTUPS.map((s, i) => (
            <AnimSection key={s.name} delay={i * 65}>
              <div className="gl" style={{ padding: 22, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 11, background: `linear-gradient(135deg,hsl(${200+i*15},70%,45%),hsl(${215+i*15},75%,60%))`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{s.emoji}</div>
                  <span className="tag" style={{ fontSize: 10 }}>{s.category}</span>
                </div>
                <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 7 }}>{s.name}</h3>
                <p style={{ fontSize: 13, color: "rgba(232,238,248,0.52)", lineHeight: 1.7, marginBottom: 16, flexGrow: 1 }}>{s.desc}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: "1px solid rgba(59,130,246,0.1)" }}>
                  <div>
                    <div style={{ fontSize: 11, color: "rgba(232,238,248,0.3)" }}>RAISING</div>
                    <div style={{ fontWeight: 800, fontSize: 16 }} className="gt">{s.raise}</div>
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(232,238,248,0.38)" }}>📍 {s.location}</div>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* KARO STARTUP STATS */}
      <section style={{ background: "rgba(59,130,246,0.03)", borderTop: "1px solid rgba(59,130,246,0.1)", borderBottom: "1px solid rgba(59,130,246,0.1)", padding: isSmall ? "80px 20px" : "110px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <span className="sl" style={{ textAlign: "center" }}>About KaroStartup</span>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 800, letterSpacing: "-1.5px", marginBottom: 16 }}>
                5 years of telling<br /><span className="gt">India's startup story.</span>
              </h2>
              <p style={{ fontSize: 16, color: "rgba(232,238,248,0.52)", maxWidth: 560, margin: "0 auto" }}>
                KaroStartup is India's leading startup storytelling media platform — publishing thousands of founder journeys and building one of the country's largest entrepreneur communities.
              </p>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: isSmall ? "1fr 1fr" : "repeat(4,1fr)", gap: 14 }}>
            {STATS.map(({ value, label }, i) => (
              <AnimSection key={label} delay={i * 70}>
                <div className="gl" style={{ padding: 26, textAlign: "center" }}>
                  <div style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, letterSpacing: "-2px", marginBottom: 8 }} className="gt">{value}</div>
                  <div style={{ fontSize: 14, color: "rgba(232,238,248,0.48)", fontWeight: 500 }}>{label}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: isSmall ? "90px 20px" : "130px 40px" }}>
        <AnimSection>
          <div style={{ textAlign: "center", position: "relative" }}>
            <div style={{ position: "absolute", inset: "-60px", background: "radial-gradient(ellipse at center,rgba(59,130,246,0.13) 0%,transparent 65%)", pointerEvents: "none" }} />
            <span className="sl" style={{ textAlign: "center" }}>Get Started</span>
            <h2 style={{ fontSize: "clamp(34px, 7vw, 74px)", fontWeight: 800, letterSpacing: "-3px", lineHeight: 1.05, marginBottom: 20 }}>
              Ready to pitch<br />your{" "}
              <span style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }} className="gt">startup?</span>
            </h2>
            <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "rgba(232,238,248,0.52)", maxWidth: 460, margin: "0 auto 44px" }}>
              Join hundreds of founders who've already taken the stage. Your investors are waiting.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", flexDirection: isSmall ? "column" : "row", alignItems: "center" }}>
              <button className="btn-p" style={{ fontSize: 16, padding: "17px 40px", width: isSmall ? "100%" : "auto", maxWidth: 300 }}>Apply Now — It's Free</button>
              <button className="btn-o" style={{ fontSize: 16, padding: "16px 40px", width: isSmall ? "100%" : "auto", maxWidth: 300 }}>Partner With Us</button>
            </div>
            <p style={{ marginTop: 24, fontSize: 13, color: "rgba(232,238,248,0.26)" }}>Applications reviewed within 5 business days · No fees · Pan-India</p>
          </div>
        </AnimSection>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(59,130,246,0.1)", padding: isSmall ? "36px 20px" : "44px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: isSmall ? "flex-start" : "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20, flexDirection: isSmall ? "column" : "row" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, background: "linear-gradient(135deg,#3B82F6,#06B6D4)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🎤</div>
            <span style={{ fontWeight: 800, fontSize: 16 }}>Karo<span className="gt">Pitch</span></span>
            <span style={{ color: "rgba(232,238,248,0.22)", marginLeft: 6, fontSize: 13 }}>by KaroStartup</span>
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {["Instagram","LinkedIn","Twitter","YouTube"].map(s => (
              <a key={s} href="#" style={{ fontSize: 13, color: "rgba(232,238,248,0.38)", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#60A5FA"}
                onMouseLeave={e => e.target.style.color = "rgba(232,238,248,0.38)"}>{s}</a>
            ))}
          </div>
          <div style={{ fontSize: 13, color: "rgba(232,238,248,0.24)" }}>© 2025 KaroStartup</div>
        </div>
      </footer>
    </div>
  );
}