import { useState, useEffect, useRef } from "react";

const MENU_ITEMS = [
  { name: "Monsoon Espresso", desc: "Double shot with Himalayan brown sugar, cardamom mist", price: "₹280", tag: "Signature", img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80" },
  { name: "Valley Cortado", desc: "Silky steamed milk, single origin Coorg beans, honey drizzle", price: "₹320", tag: "Popular", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
  { name: "Doon Matcha Latte", desc: "Ceremonial grade matcha, oat milk, turmeric swirl", price: "₹350", tag: "Trending", img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80" },
  { name: "Himalayan Cold Brew", desc: "18-hour steeped, nitro-charged, hint of vanilla", price: "₹360", tag: "New", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
  { name: "Forest Berry Croissant", desc: "Buttery layers, wild berry compote, powdered rose", price: "₹220", tag: "Baked", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80" },
  { name: "Miso Caramel Tart", desc: "Silky custard, salted miso caramel, candied hazelnuts", price: "₹290", tag: "Dessert", img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&q=80" },
];

const FEATURES = [
  { icon: "☕", title: "Single Origin Beans", desc: "Sourced from Coorg, Wayanad & Araku Valley — roasted fresh weekly." },
  { icon: "🌿", title: "Serene Interiors", desc: "Warm woods, soft lighting, plants & curated art — your perfect escape." },
  { icon: "⚡", title: "High-Speed WiFi", desc: "250 Mbps fiber. Whether you're working or streaming, we've got you." },
  { icon: "📚", title: "Creator's Corner", desc: "Dedicated quiet zone for deep work, reading & creative flow." },
  { icon: "🎵", title: "Curated Soundtrack", desc: "Lo-fi, jazz, indie — music that makes every sip feel cinematic." },
  { icon: "🌄", title: "Dehradun Views", desc: "Floor-to-ceiling windows framing the valley & the Mussoorie hills." },
];

// Fixed: replaced broken gallery-7 URL with a working one
const GALLERY_IMGS = [
  { url: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80", tall: true },
  { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&q=80", tall: true },
  { url: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80", tall: true },
];

const TESTIMONIALS = [
  { name: "Aanya Sharma", role: "Photographer, Delhi", stars: 5, review: "Hands down the most aesthetic café I've visited in Uttarakhand. The espresso is world-class and the vibe is unreal — came for 2 hours, stayed for 6.", avatar: "AS" },
  { name: "Rohan Mehta", role: "Startup Founder", stars: 5, review: "My go-to workspace in Doon. Fast WiFi, incredible matcha, and just the right ambient noise. This place makes me 3x more productive.", avatar: "RM" },
  { name: "Priya Nair", role: "Travel Blogger", stars: 5, review: "I've been to cafés across 14 countries. BrewHaven belongs on that list. The cold brew and the mountain view? Absolutely cinematic.", avatar: "PN" },
  { name: "Dev Thakur", role: "Filmmaker", stars: 5, review: "Shot a short film here — the owners were so warm, the light through those windows is golden hour magic. Nothing like this existed in Dehradun.", avatar: "DT" },
];

function AnimatedSection({ children, style = {}, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: "opacity 0.75s ease, transform 0.75s ease",
      ...style,
    }}>
      {children}
    </div>
  );
}

export default function BrewHaven() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonialTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Testimonial auto-advance
  const startTimer = () => {
    clearInterval(testimonialTimer.current);
    testimonialTimer.current = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length);
    }, 4500);
  };
  useEffect(() => {
    startTimer();
    return () => clearInterval(testimonialTimer.current);
  }, []);

  const goToTestimonial = (i) => {
    setActiveTestimonial(i);
    startTimer(); // reset timer on manual click
  };

  const whatsappLink = "https://wa.me/919876543210?text=Hi%20BrewHaven!%20I%20want%20to%20reserve%20a%20table.";

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", backgroundColor: "#FFFDF9", color: "#1F1F1F", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { -webkit-font-smoothing: antialiased; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #F5E6D3; }
        ::-webkit-scrollbar-thumb { background: #4A2C24; border-radius: 2px; }
        .sans { font-family: 'Jost', sans-serif; }

        /* Buttons */
        .btn-primary { background: #2C1810; color: #F5E6D3; border: none; cursor: pointer; letter-spacing: 0.12em; transition: all 0.3s; text-decoration: none; display: inline-block; font-family: 'Jost', sans-serif; }
        .btn-primary:hover { background: #4A2C24; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(44,24,16,0.3); }
        .btn-outline { background: transparent; color: #F5E6D3; border: 1px solid rgba(245,230,211,0.5); cursor: pointer; letter-spacing: 0.12em; transition: all 0.3s; text-decoration: none; display: inline-block; font-family: 'Jost', sans-serif; }
        .btn-outline:hover { background: rgba(245,230,211,0.1); border-color: #F5E6D3; }

        /* Cards */
        .menu-card { background: #FFFDF9; border-radius: 4px; overflow: hidden; border: 1px solid rgba(200,169,126,0.25); transition: transform 0.3s, box-shadow 0.3s; }
        .menu-card:hover { transform: translateY(-5px); box-shadow: 0 20px 48px rgba(44,24,16,0.12); }
        .menu-card:hover .menu-img { transform: scale(1.07); }
        .menu-img { transition: transform 0.6s ease; width: 100%; height: 100%; object-fit: cover; display: block; }
        .feat-card { border-radius: 4px; border: 1px solid rgba(200,169,126,0.2); transition: transform 0.3s, box-shadow 0.3s; }
        .feat-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(44,24,16,0.18); }
        .gallery-item { overflow: hidden; border-radius: 4px; }
        .gallery-item img { transition: transform 0.6s ease; display: block; width: 100%; object-fit: cover; }
        .gallery-item:hover img { transform: scale(1.06); }

        /* Animations */
        @keyframes fadeUp { from { opacity: 0; transform: translateY(36px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
        @keyframes pulseGreen { 0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.45); } 50% { box-shadow: 0 0 0 14px rgba(37,211,102,0); } }
        @keyframes marqueeScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

        /* Mobile nav overlay */
        .mobile-nav { display: none; position: fixed; inset: 0; background: rgba(26,13,8,0.97); z-index: 200; flex-direction: column; align-items: center; justify-content: center; gap: 36px; }
        .mobile-nav.open { display: flex; }

        /* Responsive breakpoints */
        @media (max-width: 900px) {
          .desktop-nav-links { display: none !important; }
          .hamburger { display: flex !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .about-img-wrap { height: 340px !important; }
          .about-stats-card { bottom: -16px !important; right: 0 !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 640px) {
          .hero-btns { flex-direction: column !important; align-items: center !important; }
          .hero-btns a { width: 100% !important; text-align: center !important; max-width: 320px; }
          .contact-info-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
          .gallery-masonry { columns: 2 !important; column-gap: 10px !important; }
          .testimonial-card { padding: 28px 22px !important; }
          .testimonial-quote { font-size: 18px !important; }
          .section-pad { padding: 72px 5% !important; }
          .about-stats-row { flex-wrap: wrap !important; gap: 28px !important; }
        }
        @media (max-width: 380px) {
          .gallery-masonry { columns: 1 !important; }
        }
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 8px; background: none; border: none; z-index: 300; }
        .hamburger span { display: block; width: 24px; height: 1.5px; background: #F5E6D3; transition: all 0.3s; }
      `}</style>

      {/* FLOATING WHATSAPP */}
      <a href={whatsappLink} target="_blank" rel="noopener noreferrer" style={{
        position: "fixed", bottom: "24px", right: "20px", zIndex: 999,
        width: "54px", height: "54px", borderRadius: "50%",
        background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center",
        textDecoration: "none",
        animation: "pulseGreen 2.5s infinite, floatY 3.2s ease-in-out infinite",
      }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* MOBILE NAV OVERLAY */}
      <div className={`mobile-nav ${mobileNavOpen ? "open" : ""}`}>
        <button onClick={() => setMobileNavOpen(false)} style={{ position: "absolute", top: "24px", right: "24px", background: "none", border: "none", cursor: "pointer", color: "#C8A97E", fontSize: "28px" }}>✕</button>
        {["menu", "about", "gallery", "contact"].map(link => (
          <a key={link} href={`#${link}`} onClick={() => setMobileNavOpen(false)}
            className="sans"
            style={{ color: "#F5E6D3", textDecoration: "none", fontSize: "28px", fontWeight: 300, letterSpacing: "0.2em", textTransform: "uppercase", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = "#C8A97E"}
            onMouseLeave={e => e.target.style.color = "#F5E6D3"}
          >{link}</a>
        ))}
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
          className="btn-primary sans"
          style={{ padding: "14px 32px", borderRadius: "2px", fontSize: "13px", letterSpacing: "0.15em", marginTop: "16px" }}
        >Reserve a Table</a>
      </div>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 5%",
        background: scrolled ? "rgba(44,24,16,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.45s ease",
        borderBottom: scrolled ? "1px solid rgba(200,169,126,0.18)" : "none",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px" }}>
          <div>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "18px", fontWeight: 500, letterSpacing: "0.1em" }}>BREWHAVEN</div>
            <div className="sans" style={{ color: "rgba(245,230,211,0.5)", fontSize: "9px", letterSpacing: "0.32em", marginTop: "-1px" }}>DEHRADUN · EST. 2023</div>
          </div>
          {/* Desktop links */}
          <div className="desktop-nav-links sans" style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            {["menu", "about", "gallery", "contact"].map(link => (
              <a key={link} href={`#${link}`}
                style={{ color: "rgba(245,230,211,0.78)", textDecoration: "none", fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#C8A97E"}
                onMouseLeave={e => e.target.style.color = "rgba(245,230,211,0.78)"}
              >{link}</a>
            ))}
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: "10px 22px", borderRadius: "2px", fontSize: "11px", letterSpacing: "0.15em" }}
            >Reserve a Table</a>
          </div>
          {/* Hamburger */}
          <button className="hamburger" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "100vh", minHeight: "600px", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80" alt="BrewHaven café"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(165deg, rgba(18,8,4,0.76) 0%, rgba(44,24,16,0.52) 50%, rgba(18,8,4,0.82) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 6%" }}>
          <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.42em", marginBottom: "20px", animation: "fadeUp 1s ease 0.15s both" }}>
            ✦ DEHRADUN'S FINEST SPECIALTY CAFÉ ✦
          </div>
          <h1 style={{ color: "#F5E6D3", fontSize: "clamp(38px, 7vw, 90px)", fontWeight: 300, lineHeight: 1.06, maxWidth: "820px", marginBottom: "22px", animation: "fadeUp 1s ease 0.4s both", textShadow: "0 4px 40px rgba(0,0,0,0.3)" }}>
            Where Every Cup<br /><em style={{ color: "#C8A97E", fontWeight: 300 }}>Tells a Story</em>
          </h1>
          <p className="sans" style={{ color: "rgba(245,230,211,0.72)", fontSize: "clamp(14px, 2.2vw, 18px)", fontWeight: 300, maxWidth: "520px", lineHeight: 1.82, marginBottom: "44px", animation: "fadeUp 1s ease 0.6s both" }}>
            Handcrafted specialty coffee, warm Himalayan interiors & a community built on good taste — in the heart of Doon Valley.
          </p>
          <div className="hero-btns" style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 1s ease 0.78s both" }}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="btn-primary sans" style={{ padding: "15px 32px", borderRadius: "2px", fontSize: "12px", letterSpacing: "0.15em" }}
            >Reserve via WhatsApp</a>
            <a href="#menu" className="btn-outline sans" style={{ padding: "15px 32px", borderRadius: "2px", fontSize: "12px", letterSpacing: "0.15em" }}>Explore Menu</a>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: "28px", left: "50%", transform: "translateX(-50%)", textAlign: "center", animation: "floatY 2.2s ease-in-out infinite" }}>
          <div className="sans" style={{ color: "rgba(245,230,211,0.4)", fontSize: "10px", letterSpacing: "0.35em", marginBottom: "8px" }}>SCROLL</div>
          <div style={{ width: "1px", height: "32px", background: "linear-gradient(to bottom, rgba(200,169,126,0.8), transparent)", margin: "0 auto" }} />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ background: "#2C1810", padding: "15px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", animation: "marqueeScroll 24s linear infinite", whiteSpace: "nowrap" }}>
          {[0, 1].map(n => (
            <span key={n} className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.35em", paddingRight: "60px" }}>
              ✦ SINGLE ORIGIN COFFEE &nbsp;&nbsp; ✦ ARTISAN BAKED GOODS &nbsp;&nbsp; ✦ HIMALAYAN AMBIENCE &nbsp;&nbsp; ✦ COZY WORK SPACE &nbsp;&nbsp; ✦ PREMIUM INTERIORS &nbsp;&nbsp; ✦ INSTAGRAM-WORTHY VIBES &nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="section-pad" style={{ padding: "100px 5%", background: "#FFFDF9" }}>
        <div className="about-grid" style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center" }}>
          <AnimatedSection>
            <div style={{ position: "relative" }}>
              <div className="about-img-wrap" style={{ height: "520px", overflow: "hidden", borderRadius: "4px" }}>
                <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&q=80" alt="Café interior"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div className="about-stats-card" style={{
                position: "absolute", bottom: "-20px", right: "-20px",
                background: "#2C1810", padding: "22px 26px", borderRadius: "4px",
                border: "1px solid rgba(200,169,126,0.3)"
              }}>
                <div style={{ color: "#C8A97E", fontSize: "38px", fontWeight: 300 }}>12K+</div>
                <div className="sans" style={{ color: "rgba(245,230,211,0.6)", fontSize: "10px", letterSpacing: "0.28em", marginTop: "4px" }}>CUPS SERVED</div>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.42em", marginBottom: "18px" }}>✦ OUR STORY</div>
            <h2 style={{ fontSize: "clamp(30px, 4.5vw, 52px)", fontWeight: 300, lineHeight: 1.1, marginBottom: "22px", color: "#2C1810" }}>
              Born from a Love of<br /><em style={{ color: "#4A2C24" }}>Good Coffee & Community</em>
            </h2>
            <div style={{ width: "52px", height: "2px", background: "#C8A97E", marginBottom: "26px" }} />
            <p className="sans" style={{ color: "#4A2C24", fontSize: "15px", lineHeight: 1.9, marginBottom: "16px", fontWeight: 300, opacity: 0.85 }}>
              BrewHaven was born in 2023 with one belief: a great cup of coffee deserves a great place to enjoy it. We're nestled in Dehradun's cultural heartbeat — a sanctuary for creators, thinkers, and anyone who appreciates beauty in the slow lane.
            </p>
            <p className="sans" style={{ color: "#4A2C24", fontSize: "15px", lineHeight: 1.9, fontWeight: 300, opacity: 0.85 }}>
              Every element — from hand-selected single-origin beans to warm walnut shelves and hand-thrown ceramic cups — is intentional. BrewHaven isn't just a café. It's a feeling.
            </p>
            <div className="about-stats-row" style={{ display: "flex", gap: "40px", marginTop: "36px" }}>
              {[["2023", "Founded"], ["3", "Bean Origins"], ["60+", "Happy Seats"]].map(([val, label]) => (
                <div key={label}>
                  <div style={{ color: "#2C1810", fontSize: "26px", fontWeight: 500 }}>{val}</div>
                  <div className="sans" style={{ color: "#C8A97E", fontSize: "10px", letterSpacing: "0.3em", marginTop: "4px" }}>{label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── MENU ── */}
      <section id="menu" className="section-pad" style={{ padding: "100px 5%", background: "#F5E6D3" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "60px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.42em", marginBottom: "14px" }}>✦ OUR OFFERINGS</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 300, color: "#2C1810" }}>Crafted with <em>Intention</em></h2>
            <p className="sans" style={{ color: "#4A2C24", fontSize: "15px", marginTop: "12px", opacity: 0.7, fontWeight: 300 }}>Each item is a considered ritual — from farm to cup.</p>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: "24px" }}>
            {MENU_ITEMS.map((item, i) => (
              <AnimatedSection key={i}>
                <div className="menu-card" style={{ cursor: "pointer" }}>
                  <div style={{ height: "210px", overflow: "hidden", position: "relative" }}>
                    <img className="menu-img" src={item.img} alt={item.name} />
                    <div className="sans" style={{
                      position: "absolute", top: "13px", left: "13px",
                      background: "#2C1810", color: "#C8A97E",
                      padding: "4px 12px", borderRadius: "2px", fontSize: "10px", letterSpacing: "0.22em"
                    }}>{item.tag.toUpperCase()}</div>
                  </div>
                  <div style={{ padding: "20px 22px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                      <h3 style={{ fontSize: "21px", fontWeight: 400, color: "#2C1810", paddingRight: "8px" }}>{item.name}</h3>
                      <span style={{ color: "#C8A97E", fontSize: "19px", fontWeight: 500, flexShrink: 0 }}>{item.price}</span>
                    </div>
                    <p className="sans" style={{ color: "#4A2C24", fontSize: "13px", lineHeight: 1.72, opacity: 0.78, fontWeight: 300 }}>{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="btn-primary sans" style={{ padding: "14px 36px", borderRadius: "2px", fontSize: "12px", letterSpacing: "0.15em" }}
            >View Full Menu on WhatsApp</a>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="section-pad" style={{ padding: "100px 5%", background: "#2C1810" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "60px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.42em", marginBottom: "14px" }}>✦ THE BREWHAVEN DIFFERENCE</div>
            <h2 style={{ fontSize: "clamp(30px, 5vw, 56px)", fontWeight: 300, color: "#F5E6D3" }}>
              More Than a Café —<br /><em style={{ color: "#C8A97E" }}>An Experience</em>
            </h2>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "20px" }}>
            {FEATURES.map((feat, i) => (
              <AnimatedSection key={i}>
                <div className="feat-card" style={{ background: "rgba(245,230,211,0.06)", padding: "32px 28px" }}>
                  <div style={{ fontSize: "32px", marginBottom: "16px" }}>{feat.icon}</div>
                  <h3 style={{ color: "#F5E6D3", fontSize: "21px", fontWeight: 400, marginBottom: "10px" }}>{feat.title}</h3>
                  <p className="sans" style={{ color: "rgba(245,230,211,0.58)", fontSize: "14px", lineHeight: 1.78, fontWeight: 300 }}>{feat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="section-pad" style={{ padding: "100px 5%", background: "#FFFDF9" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "60px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.42em", marginBottom: "14px" }}>✦ OUR SPACE</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 300, color: "#2C1810" }}>Made to be <em>Photographed</em></h2>
          </AnimatedSection>
          {/* Masonry gallery — 3 cols desktop, 2 cols tablet, 1 col mobile */}
          <div className="gallery-masonry" style={{ columns: "3 200px", columnGap: "14px" }}>
            {GALLERY_IMGS.map((img, i) => (
              <div key={i} className="gallery-item" style={{ breakInside: "avoid", marginBottom: "14px" }}>
                <img
                  src={img.url}
                  alt={`BrewHaven gallery ${i + 1}`}
                  loading="lazy"
                  style={{ height: img.tall ? "340px" : "220px", objectFit: "cover", width: "100%", display: "block" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-pad" style={{ padding: "100px 5%", background: "#F5E6D3" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.42em", marginBottom: "14px" }}>✦ GUEST VOICES</div>
            <h2 style={{ fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 300, color: "#2C1810" }}>
              They Came for Coffee.<br /><em>They Stayed for the Feeling.</em>
            </h2>
          </AnimatedSection>

          {/* Carousel: fixed-height wrapper so cards don't collapse */}
          <div style={{ position: "relative", minHeight: "320px" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{
                position: "absolute", inset: 0,
                opacity: i === activeTestimonial ? 1 : 0,
                transform: i === activeTestimonial ? "translateY(0)" : "translateY(14px)",
                transition: "opacity 0.65s ease, transform 0.65s ease",
                pointerEvents: i === activeTestimonial ? "auto" : "none",
              }}>
                <div className="testimonial-card" style={{
                  background: "#FFFDF9", borderRadius: "4px", padding: "40px 44px",
                  border: "1px solid rgba(200,169,126,0.28)",
                  boxShadow: "0 8px 40px rgba(44,24,16,0.07)"
                }}>
                  {/* Stars */}
                  <div style={{ display: "flex", gap: "3px", marginBottom: "20px" }}>
                    {Array.from({ length: t.stars }).map((_, s) => (
                      <span key={s} style={{ color: "#C8A97E", fontSize: "16px" }}>★</span>
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="testimonial-quote" style={{ color: "#2C1810", fontSize: "clamp(18px, 2.8vw, 25px)", fontWeight: 300, lineHeight: 1.58, fontStyle: "italic", marginBottom: "28px" }}>
                    "{t.review}"
                  </p>
                  {/* Author */}
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "50%", flexShrink: 0,
                      background: "#2C1810", display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#C8A97E", fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.05em"
                    }}>{t.avatar}</div>
                    <div>
                      <div style={{ color: "#2C1810", fontSize: "17px", fontWeight: 500 }}>{t.name}</div>
                      <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.12em", marginTop: "2px" }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots navigation */}
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "340px" }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => goToTestimonial(i)}
                aria-label={`Go to review ${i + 1}`}
                style={{
                  width: i === activeTestimonial ? "28px" : "8px",
                  height: "8px", borderRadius: "4px", border: "none", cursor: "pointer", padding: 0,
                  background: i === activeTestimonial ? "#2C1810" : "#C8A97E",
                  transition: "all 0.35s ease",
                }}
              />
            ))}
          </div>

          {/* Arrow navigation for extra clarity */}
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "20px" }}>
            <button onClick={() => goToTestimonial((activeTestimonial - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              style={{ background: "none", border: "1px solid rgba(44,24,16,0.25)", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", color: "#2C1810", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#2C1810"; e.currentTarget.style.color = "#F5E6D3"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#2C1810"; }}
            >‹</button>
            <button onClick={() => goToTestimonial((activeTestimonial + 1) % TESTIMONIALS.length)}
              style={{ background: "none", border: "1px solid rgba(44,24,16,0.25)", borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer", color: "#2C1810", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#2C1810"; e.currentTarget.style.color = "#F5E6D3"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#2C1810"; }}
            >›</button>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section id="contact" className="section-pad" style={{ padding: "100px 5%", background: "#4A2C24", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1400&q=80)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.1 }} />
        <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <AnimatedSection>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.42em", marginBottom: "18px" }}>✦ VISIT US</div>
            <h2 style={{ fontSize: "clamp(36px, 6vw, 68px)", fontWeight: 300, color: "#F5E6D3", marginBottom: "20px", lineHeight: 1.1 }}>
              Your Table<br /><em style={{ color: "#C8A97E" }}>Awaits You</em>
            </h2>
            <p className="sans" style={{ color: "rgba(245,230,211,0.68)", fontSize: "clamp(15px, 2vw, 17px)", fontWeight: 300, marginBottom: "44px", lineHeight: 1.78 }}>
              Walk in or reserve via WhatsApp. We're always glad to see you.
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="sans"
              style={{ background: "#C8A97E", color: "#2C1810", padding: "17px 44px", borderRadius: "2px", fontSize: "13px", letterSpacing: "0.18em", display: "inline-block", textDecoration: "none", fontWeight: 500, transition: "all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#D9B99B"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#C8A97E"; e.currentTarget.style.transform = "none"; }}
            >RESERVE ON WHATSAPP</a>

            {/* Info cards — single column on mobile */}
            <div className="contact-info-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "56px" }}>
              {[
                { icon: "📍", label: "Location", val: "Rajpur Road, Dehradun, Uttarakhand 248001" },
                { icon: "🕐", label: "Hours", val: "Mon–Sun: 8:00 AM – 11:00 PM" },
                { icon: "📞", label: "Phone", val: "+91 98765 43210" },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{ background: "rgba(245,230,211,0.07)", padding: "24px 18px", borderRadius: "4px", border: "1px solid rgba(200,169,126,0.2)", textAlign: "center" }}>
                  <div style={{ fontSize: "22px", marginBottom: "10px" }}>{icon}</div>
                  <div className="sans" style={{ color: "#C8A97E", fontSize: "10px", letterSpacing: "0.3em", marginBottom: "7px" }}>{label.toUpperCase()}</div>
                  <div className="sans" style={{ color: "rgba(245,230,211,0.76)", fontSize: "13px", lineHeight: 1.65, fontWeight: 300 }}>{val}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── MAP ── */}
      <section style={{ height: "380px", position: "relative" }}>
        <iframe
          title="BrewHaven Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55549.00989316278!2d77.98826847822266!3d30.316494800000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929c356c888af%3A0x4c3562c032518799!2sDehradun%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1712345678901"
          width="100%" height="100%"
          style={{ border: 0, display: "block", filter: "sepia(22%) contrast(1.04) saturate(0.88)" }}
          allowFullScreen loading="lazy"
        />
        <div style={{ position: "absolute", bottom: "22px", left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap" }}>
          <a href="https://maps.google.com/?q=Rajpur+Road+Dehradun" target="_blank" rel="noopener noreferrer"
            className="sans"
            style={{ background: "#2C1810", color: "#F5E6D3", textDecoration: "none", padding: "12px 28px", borderRadius: "2px", fontSize: "11px", letterSpacing: "0.22em", boxShadow: "0 8px 28px rgba(0,0,0,0.28)" }}
          >GET DIRECTIONS →</a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#160A06", padding: "64px 5% 36px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "40px", marginBottom: "52px" }}>
            <div>
              <div className="sans" style={{ color: "#C8A97E", fontSize: "19px", fontWeight: 500, letterSpacing: "0.1em", marginBottom: "5px" }}>BREWHAVEN</div>
              <div className="sans" style={{ color: "rgba(245,230,211,0.35)", fontSize: "9px", letterSpacing: "0.36em", marginBottom: "16px" }}>DEHRADUN · EST. 2023</div>
              <p className="sans" style={{ color: "rgba(245,230,211,0.45)", fontSize: "13px", lineHeight: 1.85, fontWeight: 300, maxWidth: "260px" }}>
                Specialty coffee, warm ambience & Himalayan calm — all in one beautiful corner of Doon.
              </p>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                {["📸", "▶️", "𝕏"].map((icon, i) => (
                  <button key={i} style={{ width: "36px", height: "36px", borderRadius: "2px", background: "rgba(245,230,211,0.06)", border: "1px solid rgba(200,169,126,0.18)", cursor: "pointer", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(200,169,126,0.14)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(245,230,211,0.06)"}
                  >{icon}</button>
                ))}
              </div>
            </div>
            {[
              { title: "Navigate", links: ["About Us", "Menu", "Gallery", "Contact", "Careers"] },
              { title: "Experience", links: ["Private Events", "Masterclasses", "Catering", "Gift Cards"] },
              { title: "Contact", links: ["Rajpur Road, Doon", "+91 98765 43210", "hello@brewhaven.in", "Mon–Sun 8AM–11PM"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <div className="sans" style={{ color: "#C8A97E", fontSize: "10px", letterSpacing: "0.36em", marginBottom: "16px" }}>{title.toUpperCase()}</div>
                {links.map(link => (
                  <div key={link} className="sans" style={{ color: "rgba(245,230,211,0.45)", fontSize: "13px", marginBottom: "9px", fontWeight: 300, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#C8A97E"}
                    onMouseLeave={e => e.target.style.color = "rgba(245,230,211,0.45)"}
                  >{link}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(200,169,126,0.12)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
            <div className="sans" style={{ color: "rgba(245,230,211,0.25)", fontSize: "12px" }}>© 2024 BrewHaven. All rights reserved.</div>
            <div className="sans" style={{ color: "rgba(245,230,211,0.25)", fontSize: "12px" }}>Crafted with ☕ in Dehradun</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
