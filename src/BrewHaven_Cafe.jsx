import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Menu", "About", "Gallery", "Contact"];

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

const GALLERY_IMGS = [
  { url: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80", tall: true },
  { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&q=80", tall: true },
  { url: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=600&q=80", tall: false },
  { url: "https://images.unsplash.com/photo-1507914997125-e2e3c1aebde0?w=600&q=80", tall: true },
];

const TESTIMONIALS = [
  { name: "Aanya Sharma", role: "Photographer, Delhi", stars: 5, review: "Hands down the most aesthetic café I've visited in Uttarakhand. The espresso is world-class and the vibe is unreal — came for 2 hours, stayed for 6.", avatar: "AS" },
  { name: "Rohan Mehta", role: "Startup Founder", stars: 5, review: "My go-to workspace in Doon. Fast WiFi, incredible matcha, and just the right ambient noise. This place makes me 3x more productive.", avatar: "RM" },
  { name: "Priya Nair", role: "Travel Blogger", stars: 5, review: "I've been to cafés across 14 countries. BrewHaven belongs on that list. The cold brew and the mountain view? Absolutely cinematic.", avatar: "PN" },
  { name: "Dev Thakur", role: "Filmmaker", stars: 5, review: "Shot a short film here — the owners were so warm, the light through those windows is golden hour magic. Nothing like this existed in Dehradun.", avatar: "DT" },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: "#C8A97E" }} className="text-sm">★</span>
      ))}
    </div>
  );
}

function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      {children}
    </div>
  );
}

export default function BrewHaven() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const whatsappLink = "https://wa.me/919876543210?text=Hi%20BrewHaven!%20I%20want%20to%20reserve%20a%20table.";

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", backgroundColor: "#FFFDF9", color: "#1F1F1F", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { -webkit-font-smoothing: antialiased; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #F5E6D3; }
        ::-webkit-scrollbar-thumb { background: #4A2C24; border-radius: 2px; }
        .sans { font-family: 'Jost', sans-serif; }
        .menu-card:hover .menu-img { transform: scale(1.07); }
        .gallery-item:hover img { transform: scale(1.06); }
        .feature-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(44,24,16,0.12); }
        .btn-primary { background: #2C1810; color: #F5E6D3; border: none; cursor: pointer; letter-spacing: 0.12em; transition: all 0.3s; }
        .btn-primary:hover { background: #4A2C24; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(44,24,16,0.3); }
        .btn-outline { background: transparent; color: #F5E6D3; border: 1px solid rgba(245,230,211,0.5); cursor: pointer; letter-spacing: 0.12em; transition: all 0.3s; }
        .btn-outline:hover { background: rgba(245,230,211,0.1); border-color: #F5E6D3; }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(44,24,16,0.3); } 50% { box-shadow: 0 0 0 12px rgba(44,24,16,0); } }
      `}</style>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "fixed", bottom: "28px", right: "24px", zIndex: 999,
          width: "56px", height: "56px", borderRadius: "50%",
          background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
          animation: "pulse 2.5s infinite, float 3s ease-in-out infinite",
          textDecoration: "none",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* NAVBAR */}
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: "0 5%",
          background: scrolled ? "rgba(44,24,16,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "all 0.5s ease",
          borderBottom: scrolled ? "1px solid rgba(200,169,126,0.2)" : "none",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
          <div>
            <div style={{ color: "#C8A97E", fontSize: "22px", fontWeight: 600, letterSpacing: "0.08em" }}>BREWHAVEN</div>
            <div className="sans" style={{ color: "rgba(245,230,211,0.6)", fontSize: "10px", letterSpacing: "0.3em", marginTop: "-2px" }}>DEHRADUN • EST. 2023</div>
          </div>
          <div className="sans" style={{ display: "flex", gap: "36px", alignItems: "center" }}>
            {NAV_LINKS.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`}
                style={{ color: "rgba(245,230,211,0.8)", textDecoration: "none", fontSize: "13px", letterSpacing: "0.15em", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#C8A97E"}
                onMouseLeave={e => e.target.style.color = "rgba(245,230,211,0.8)"}
              >{link}</a>
            ))}
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="btn-primary sans"
              style={{ padding: "10px 22px", borderRadius: "2px", fontSize: "12px", textDecoration: "none", display: "inline-block" }}
            >Reserve a Table</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", height: "100vh", minHeight: "680px", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=80"
          alt="BrewHaven Café"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(165deg, rgba(20,10,5,0.72) 0%, rgba(44,24,16,0.55) 50%, rgba(20,10,5,0.78) 100%)"
        }} />
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 5%"
        }}>
          <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.4em", marginBottom: "24px", animation: "fadeUp 1s ease 0.2s both" }}>
            ✦ DEHRADUN'S FINEST ✦
          </div>
          <h1 style={{
            color: "#F5E6D3", fontSize: "clamp(44px, 8vw, 96px)", fontWeight: 300,
            lineHeight: 1.05, maxWidth: "820px", marginBottom: "28px",
            animation: "fadeUp 1s ease 0.45s both",
            textShadow: "0 4px 40px rgba(0,0,0,0.3)"
          }}>
            Where Every Cup<br />
            <em style={{ color: "#C8A97E", fontWeight: 300 }}>Tells a Story</em>
          </h1>
          <p className="sans" style={{
            color: "rgba(245,230,211,0.75)", fontSize: "clamp(15px, 2.2vw, 19px)", fontWeight: 300,
            maxWidth: "560px", lineHeight: 1.7, marginBottom: "48px",
            animation: "fadeUp 1s ease 0.65s both"
          }}>
            Handcrafted specialty coffee, warm Himalayan interiors, and a community built on good taste — tucked in the heart of Doon Valley.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 1s ease 0.85s both" }}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="btn-primary sans"
              style={{ padding: "16px 36px", borderRadius: "2px", fontSize: "13px", letterSpacing: "0.15em", textDecoration: "none" }}
            >Reserve via WhatsApp</a>
            <a href="#menu"
              className="btn-outline sans"
              style={{ padding: "16px 36px", borderRadius: "2px", fontSize: "13px", letterSpacing: "0.15em", textDecoration: "none" }}
            >Explore Menu</a>
          </div>
        </div>
        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: "36px", left: "50%", transform: "translateX(-50%)", animation: "float 2s ease-in-out infinite", textAlign: "center" }}>
          <div className="sans" style={{ color: "rgba(245,230,211,0.5)", fontSize: "11px", letterSpacing: "0.3em", marginBottom: "8px" }}>SCROLL</div>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(200,169,126,0.8), transparent)", margin: "0 auto" }} />
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div style={{ background: "#2C1810", padding: "18px 0", overflow: "hidden" }}>
        <div className="sans" style={{ display: "flex", gap: "60px", animation: "float 0s linear", whiteSpace: "nowrap", color: "#C8A97E", fontSize: "12px", letterSpacing: "0.3em" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} style={{ display: "inline-flex", gap: "60px" }}>
              <span>✦ SINGLE ORIGIN COFFEE</span><span>✦ ARTISAN BAKED GOODS</span><span>✦ PREMIUM INTERIORS</span><span>✦ HIMALAYAN AMBIENCE</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" style={{ padding: "120px 5%", background: "#FFFDF9" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <AnimatedSection>
            <div style={{ position: "relative" }}>
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&q=80"
                alt="Café interior"
                style={{ width: "100%", height: "580px", objectFit: "cover", borderRadius: "4px" }}
              />
              <div style={{
                position: "absolute", bottom: "-28px", right: "-28px",
                background: "#2C1810", padding: "28px 32px", borderRadius: "4px",
                border: "1px solid rgba(200,169,126,0.3)"
              }}>
                <div style={{ color: "#C8A97E", fontSize: "44px", fontWeight: 300 }}>12K+</div>
                <div className="sans" style={{ color: "rgba(245,230,211,0.7)", fontSize: "12px", letterSpacing: "0.25em", marginTop: "4px" }}>CUPS SERVED</div>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.4em", marginBottom: "20px" }}>✦ OUR STORY</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 300, lineHeight: 1.1, marginBottom: "28px", color: "#2C1810" }}>
              Born from a Love of<br />
              <em style={{ color: "#4A2C24" }}>Good Coffee & Community</em>
            </h2>
            <div style={{ width: "60px", height: "2px", background: "#C8A97E", marginBottom: "32px" }} />
            <p className="sans" style={{ color: "#4A2C24", fontSize: "16px", lineHeight: 1.85, marginBottom: "20px", fontWeight: 300, opacity: 0.85 }}>
              BrewHaven was born in 2023 with one belief: that a great cup of coffee deserves a great place to enjoy it. We're nestled in Dehradun's cultural heartbeat — a sanctuary for creators, thinkers, lovers, and anyone who appreciates beauty in the slow lane.
            </p>
            <p className="sans" style={{ color: "#4A2C24", fontSize: "16px", lineHeight: 1.85, fontWeight: 300, opacity: 0.85 }}>
              Every element — from our hand-selected single-origin beans to the warm walnut shelves and hand-thrown ceramic cups — is intentional. BrewHaven isn't just a café. It's a feeling.
            </p>
            <div style={{ display: "flex", gap: "48px", marginTop: "44px" }}>
              {[["Since", "2023"], ["Beans", "3 Origins"], ["Seats", "60+"]].map(([label, val]) => (
                <div key={label}>
                  <div style={{ color: "#2C1810", fontSize: "28px", fontWeight: 500 }}>{val}</div>
                  <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.3em", marginTop: "4px" }}>{label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ padding: "120px 5%", background: "#F5E6D3" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "72px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.4em", marginBottom: "16px" }}>✦ OUR OFFERINGS</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300, color: "#2C1810" }}>
              Crafted with <em>Intention</em>
            </h2>
            <p className="sans" style={{ color: "#4A2C24", fontSize: "16px", marginTop: "16px", opacity: 0.75, fontWeight: 300 }}>
              Each item is a considered ritual — from farm to cup.
            </p>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "28px" }}>
            {MENU_ITEMS.map((item, i) => (
              <AnimatedSection key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="menu-card" style={{
                  background: "#FFFDF9", borderRadius: "4px", overflow: "hidden",
                  border: "1px solid rgba(200,169,126,0.25)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer"
                }}
                  onMouseEnter={e => e.currentTarget.style.cssText += "transform:translateY(-6px);box-shadow:0 20px 48px rgba(44,24,16,0.12);"}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ height: "220px", overflow: "hidden", position: "relative" }}>
                    <img className="menu-img" src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} />
                    <div style={{
                      position: "absolute", top: "14px", left: "14px",
                      background: "#2C1810", color: "#C8A97E",
                      padding: "5px 14px", borderRadius: "2px",
                      fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "0.25em"
                    }}>{item.tag.toUpperCase()}</div>
                  </div>
                  <div style={{ padding: "24px 26px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                      <h3 style={{ fontSize: "22px", fontWeight: 400, color: "#2C1810" }}>{item.name}</h3>
                      <span style={{ color: "#C8A97E", fontSize: "20px", fontWeight: 500 }}>{item.price}</span>
                    </div>
                    <p className="sans" style={{ color: "#4A2C24", fontSize: "14px", lineHeight: 1.7, opacity: 0.8, fontWeight: 300 }}>{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "56px" }}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="btn-primary sans"
              style={{ padding: "16px 44px", borderRadius: "2px", fontSize: "13px", letterSpacing: "0.15em", display: "inline-block", textDecoration: "none" }}
            >View Full Menu on WhatsApp</a>
          </div>
        </div>
      </section>

      {/* EXPERIENCE / WHY US */}
      <section style={{ padding: "120px 5%", background: "#2C1810" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "72px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.4em", marginBottom: "16px" }}>✦ THE BREWHAVEN DIFFERENCE</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300, color: "#F5E6D3" }}>
              More Than a Café —<br /><em style={{ color: "#C8A97E" }}>An Experience</em>
            </h2>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
            {FEATURES.map((feat, i) => (
              <AnimatedSection key={i}>
                <div className="feature-card" style={{
                  background: "rgba(245,230,211,0.06)", borderRadius: "4px",
                  border: "1px solid rgba(200,169,126,0.2)",
                  padding: "36px 32px", transition: "transform 0.3s, box-shadow 0.3s",
                }}>
                  <div style={{ fontSize: "36px", marginBottom: "18px" }}>{feat.icon}</div>
                  <h3 style={{ color: "#F5E6D3", fontSize: "22px", fontWeight: 400, marginBottom: "12px" }}>{feat.title}</h3>
                  <p className="sans" style={{ color: "rgba(245,230,211,0.6)", fontSize: "15px", lineHeight: 1.75, fontWeight: 300 }}>{feat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ padding: "120px 5%", background: "#FFFDF9" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "72px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.4em", marginBottom: "16px" }}>✦ OUR SPACE</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300, color: "#2C1810" }}>
              Made to be <em>Photographed</em>
            </h2>
          </AnimatedSection>
          <div style={{ columns: "3 260px", columnGap: "16px" }}>
            {GALLERY_IMGS.map((img, i) => (
              <div key={i} className="gallery-item" style={{ breakInside: "avoid", marginBottom: "16px", overflow: "hidden", borderRadius: "4px" }}>
                <img
                  src={img.url}
                  alt={`Gallery ${i + 1}`}
                  style={{
                    width: "100%",
                    height: img.tall ? "380px" : "240px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                    cursor: "zoom-in"
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "120px 5%", background: "#F5E6D3" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "72px" }}>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.4em", marginBottom: "16px" }}>✦ GUEST VOICES</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 300, color: "#2C1810" }}>
              They Came for Coffee.<br />
              <em>They Stayed for the Feeling.</em>
            </h2>
          </AnimatedSection>
          <div style={{ position: "relative", minHeight: "280px" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{
                position: "absolute", inset: 0,
                opacity: i === activeTestimonial ? 1 : 0,
                transform: i === activeTestimonial ? "translateY(0)" : "translateY(16px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
                pointerEvents: i === activeTestimonial ? "auto" : "none",
              }}>
                <div style={{
                  background: "#FFFDF9", borderRadius: "4px", padding: "48px 52px",
                  border: "1px solid rgba(200,169,126,0.3)",
                  boxShadow: "0 8px 40px rgba(44,24,16,0.08)"
                }}>
                  <div style={{ marginBottom: "24px" }}><StarRating count={t.stars} /></div>
                  <p style={{ color: "#2C1810", fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 300, lineHeight: 1.55, fontStyle: "italic", marginBottom: "32px" }}>
                    "{t.review}"
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{
                      width: "48px", height: "48px", borderRadius: "50%",
                      background: "#2C1810", display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#C8A97E", fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 500, letterSpacing: "0.05em"
                    }}>{t.avatar}</div>
                    <div>
                      <div style={{ color: "#2C1810", fontSize: "18px", fontWeight: 500 }}>{t.name}</div>
                      <div className="sans" style={{ color: "#C8A97E", fontSize: "13px", letterSpacing: "0.1em", marginTop: "2px" }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "300px" }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                width: i === activeTestimonial ? "32px" : "8px", height: "8px",
                borderRadius: "4px", border: "none", cursor: "pointer",
                background: i === activeTestimonial ? "#2C1810" : "#C8A97E",
                transition: "all 0.3s", padding: 0
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section id="contact" style={{
        padding: "120px 5%",
        background: "#4A2C24",
        position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1800&q=80)",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.12
        }} />
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <AnimatedSection>
            <div className="sans" style={{ color: "#C8A97E", fontSize: "12px", letterSpacing: "0.4em", marginBottom: "20px" }}>✦ VISIT US</div>
            <h2 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, color: "#F5E6D3", marginBottom: "24px", lineHeight: 1.1 }}>
              Your Table<br /><em style={{ color: "#C8A97E" }}>Awaits You</em>
            </h2>
            <p className="sans" style={{ color: "rgba(245,230,211,0.7)", fontSize: "18px", fontWeight: 300, marginBottom: "52px", lineHeight: 1.7 }}>
              Walk in or reserve via WhatsApp. We're always glad to see you.
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="btn-primary sans"
              style={{
                padding: "20px 52px", borderRadius: "2px", fontSize: "14px",
                letterSpacing: "0.15em", display: "inline-block", textDecoration: "none",
                background: "#C8A97E", color: "#2C1810"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#D9B99B"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#C8A97E"; e.currentTarget.style.transform = "none"; }}
            >Reserve on WhatsApp</a>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px", marginTop: "72px" }}>
              {[
                { icon: "📍", label: "Location", val: "Rajpur Road, Dehradun, Uttarakhand 248001" },
                { icon: "🕐", label: "Hours", val: "Mon–Sun: 8:00 AM – 11:00 PM" },
                { icon: "📞", label: "Phone", val: "+91 98765 43210" },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{
                  background: "rgba(245,230,211,0.07)", padding: "28px 24px",
                  borderRadius: "4px", border: "1px solid rgba(200,169,126,0.2)",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: "24px", marginBottom: "12px" }}>{icon}</div>
                  <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.3em", marginBottom: "8px" }}>{label.toUpperCase()}</div>
                  <div className="sans" style={{ color: "rgba(245,230,211,0.8)", fontSize: "14px", lineHeight: 1.6, fontWeight: 300 }}>{val}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* MAP */}
      <section style={{ height: "420px", position: "relative" }}>
        <iframe
          title="BrewHaven Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55549.00989316278!2d77.98826847822266!3d30.316494800000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929c356c888af%3A0x4c3562c032518799!2sDehradun%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1712345678901"
          width="100%" height="100%" style={{ border: 0, display: "block", filter: "sepia(20%) contrast(1.05) saturate(0.9)" }}
          allowFullScreen loading="lazy"
        />
        <div style={{ position: "absolute", bottom: "28px", left: "50%", transform: "translateX(-50%)" }}>
          <a
            href="https://maps.google.com/?q=Rajpur+Road+Dehradun"
            target="_blank" rel="noopener noreferrer"
            className="sans"
            style={{
              background: "#2C1810", color: "#F5E6D3", textDecoration: "none",
              padding: "14px 32px", borderRadius: "2px", fontSize: "12px",
              letterSpacing: "0.2em", boxShadow: "0 8px 32px rgba(0,0,0,0.25)"
            }}
          >GET DIRECTIONS →</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1A0D08", padding: "72px 5% 40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "64px" }}>
            <div>
              <div style={{ color: "#C8A97E", fontSize: "24px", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "6px" }}>BREWHAVEN</div>
              <div className="sans" style={{ color: "rgba(245,230,211,0.4)", fontSize: "10px", letterSpacing: "0.35em", marginBottom: "20px" }}>DEHRADUN • EST. 2023</div>
              <p className="sans" style={{ color: "rgba(245,230,211,0.5)", fontSize: "14px", lineHeight: 1.8, fontWeight: 300, maxWidth: "280px" }}>
                Specialty coffee, warm ambience, and Himalayan calm — all in one beautiful corner of Dehradun.
              </p>
              <div style={{ display: "flex", gap: "14px", marginTop: "24px" }}>
                {["📸", "▶️", "𝕏"].map((icon, i) => (
                  <button key={i} style={{
                    width: "38px", height: "38px", borderRadius: "2px",
                    background: "rgba(245,230,211,0.07)", border: "1px solid rgba(200,169,126,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", fontSize: "15px", transition: "background 0.2s"
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(200,169,126,0.15)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(245,230,211,0.07)"}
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
                <div className="sans" style={{ color: "#C8A97E", fontSize: "11px", letterSpacing: "0.35em", marginBottom: "20px" }}>{title.toUpperCase()}</div>
                {links.map(link => (
                  <div key={link} className="sans" style={{ color: "rgba(245,230,211,0.5)", fontSize: "14px", marginBottom: "10px", fontWeight: 300, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#C8A97E"}
                    onMouseLeave={e => e.target.style.color = "rgba(245,230,211,0.5)"}
                  >{link}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(200,169,126,0.15)", paddingTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <div className="sans" style={{ color: "rgba(245,230,211,0.3)", fontSize: "12px" }}>© 2024 BrewHaven. All rights reserved.</div>
            <div className="sans" style={{ color: "rgba(245,230,211,0.3)", fontSize: "12px" }}>Crafted with ☕ in Dehradun</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
