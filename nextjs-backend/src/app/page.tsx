/* eslint-disable react/no-unescaped-entities */
"use client";

import { useMemo, useState } from "react";

type Lang = "en" | "am" | "om";

const copy: Record<Lang, { title: string; subtitle: string; from: string; to: string; action: string; tagline: string; langLabel: string; helper: string; }> = {
  en: {
    title: "Welcome to AARTEMS",
    subtitle: "Plan smarter routes across Addis Ababa in real time.",
    from: "From",
    to: "To",
    action: "Find Route",
    tagline: "Live traffic, officer alerts, and incident reporting.",
    langLabel: "Language",
    helper: "Select your start and destination to begin."
  },
  am: {
    title: "እንኳን ወደ AARTEMS በደህና መጡ",
    subtitle: "በእውነተኛ ጊዜ ትራፊክን በመከታተል የመንገድዎን ጉዞ ያቀዱ።",
    from: "ከየት",
    to: "ወዴት",
    action: "መንገዱን አግኝ",
    tagline: "ቀጥታ ትራፊክ፣ የኮንስታብል ማሳወቂያዎችና የኢንሲደንት ሪፖርት።",
    langLabel: "ቋንቋ",
    helper: "መነሻና መድረሻዎን ይምረጡ እና ይጀምሩ።"
  },
  om: {
    title: "Baga gara AARTEMS dhufte",
    subtitle: "Daandiiwwan sirnaan qopheessi, tajaajila yeroo dhugaa fayyadami.",
    from: "Eessaa",
    to: "Gara eessa",
    action: "Daandii argadhu",
    tagline: "Trraafika yeroo dhugaa, dhaabbata poolisii fi gabaasa mudaa.",
    langLabel: "Afaan",
    helper: "Eessaa fi gara eessa filadhu itti fufi."
  }
};

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const t = useMemo(() => copy[lang], [lang]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        background:
          "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.15), transparent 25%), radial-gradient(circle at 80% 0%, rgba(16,185,129,0.15), transparent 25%), #0f172a"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "960px",
          display: "grid",
          gap: "1.5rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))"
        }}
      >
        <section
          style={{
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px",
            padding: "2rem",
            color: "#e5e7eb",
            boxShadow: "0 20px 50px rgba(0,0,0,0.25)"
          }}
        >
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <span
                style={{
                  background: "linear-gradient(135deg, #22d3ee, #2563eb)",
                  color: "#0b1224",
                  borderRadius: "12px",
                  padding: "0.45rem 0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.02em"
                }}
              >
                AARTEMS
              </span>
              <p style={{ margin: 0, fontSize: "0.95rem", opacity: 0.8 }}>{t.tagline}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <label style={{ fontSize: "0.9rem", opacity: 0.8 }}>{t.langLabel}</label>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "#e5e7eb",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  padding: "0.45rem 0.75rem"
                }}
              >
                <option value="en">English</option>
                <option value="am">አማርኛ</option>
                <option value="om">Afaan Oromoo</option>
              </select>
            </div>
          </header>

          <h1 style={{ margin: "0 0 0.35rem 0", fontSize: "2rem", color: "#fff" }}>{t.title}</h1>
          <p style={{ margin: "0 0 1.5rem 0", fontSize: "1.05rem", color: "rgba(229,231,235,0.85)" }}>
            {t.subtitle}
          </p>

          <div style={{ display: "grid", gap: "0.9rem" }}>
            <div style={{ display: "grid", gap: "0.9rem", gridTemplateColumns: "1fr 1fr" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.35rem", fontSize: "0.95rem", color: "#cbd5e1" }}>
                  {t.from}
                </label>
                <input
                  type="text"
                  placeholder="e.g., Bole Medhanialem"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.35rem", fontSize: "0.95rem", color: "#cbd5e1" }}>
                  {t.to}
                </label>
                <input
                  type="text"
                  placeholder="e.g., Piassa"
                  style={inputStyle}
                />
              </div>
            </div>
            <div
              style={{
                marginTop: "0.9rem",
                display: "grid",
                gap: "0.6rem",
                gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)"
              }}
            >
              <button
                style={{
                  padding: "0.9rem 1rem",
                  borderRadius: "12px",
                  border: "none",
                  background: "linear-gradient(135deg, #22d3ee, #2563eb)",
                  color: "#0b1224",
                  fontWeight: 700,
                  fontSize: "1rem",
                  cursor: "pointer",
                  boxShadow: "0 14px 28px rgba(37,99,235,0.35)"
                }}
              >
                {t.action}
              </button>
              <button
                style={{
                  padding: "0.9rem 1rem",
                  borderRadius: "12px",
                  border: "1px solid rgba(248,250,252,0.4)",
                  background: "rgba(15,23,42,0.85)",
                  color: "#e5e7eb",
                  fontWeight: 600,
                  fontSize: "0.98rem",
                  cursor: "pointer"
                }}
              >
                {/* emergency registration / quick SOS */}
                Emergency report
              </button>
            </div>
            <p style={{ margin: "0.6rem 0 0", fontSize: "0.95rem", color: "rgba(229,231,235,0.8)" }}>
              {t.helper} GPS-powered routing and emergency registration will be available after sign up.
            </p>
          </div>
        </section>

        <section
          style={{
            background: "linear-gradient(165deg, rgba(34,211,238,0.12), rgba(37,99,235,0.08))",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: "2rem",
            color: "#e5e7eb",
            boxShadow: "0 16px 40px rgba(0,0,0,0.18)",
            display: "grid",
            gap: "1rem",
            alignContent: "start"
          }}
        >
          <div>
            <p style={{ margin: "0 0 0.35rem 0", fontSize: "0.95rem", letterSpacing: "0.04em", opacity: 0.85 }}>
              Driver • Officer • Control Center
            </p>
            <h2 style={{ margin: 0, fontSize: "1.6rem", color: "#fff" }}>
              Real-time traffic, incidents, and officer coordination.
            </h2>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.65rem" }}>
            {[
              "Report or receive incidents instantly.",
              "See congestion hotspots as they evolve.",
              "Coordinate officers with live locations.",
              "Support Amharic and Afaan Oromo from day one."
            ].map((item) => (
              <li
                key={item}
                style={{
                  display: "flex",
                  gap: "0.6rem",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px",
                  padding: "0.65rem 0.75rem"
                }}
              >
                <span style={{ color: "#22d3ee" }}>●</span>
                <span style={{ color: "rgba(229,231,235,0.9)" }}>{item}</span>
              </li>
            ))}
          </ul>
          <div
            style={{
              marginTop: "0.5rem",
              background: "rgba(15,23,42,0.55)",
              borderRadius: "14px",
              padding: "1rem",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "grid",
              gap: "0.4rem"
            }}
          >
            <p style={{ margin: 0, fontSize: "0.95rem", color: "#cbd5e1" }}>
              Coming up next
            </p>
            <p style={{ margin: 0, color: "rgba(229,231,235,0.92)" }}>
              Nearby incidents API, live Socket.io alerts, and the Flutter driver/officer apps tied to this backend.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.85rem 0.9rem",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.14)",
  background: "rgba(255,255,255,0.08)",
  color: "#e5e7eb",
  fontSize: "1rem"
};


