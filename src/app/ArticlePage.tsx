import { useParams, useNavigate } from "react-router";
import { useEffect } from "react";
import { motion } from "motion/react";
import { articles } from "../data/newsArticles";

import _logoLarge from "@/assets/mob_logo_large_v2.svg";
const imgLogoLarge = _logoLarge;

export default function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = articles.find(a => a.id === Number(id));

  useEffect(() => { window.scrollTo(0, 0); }, []);

  if (!article) {
    return (
      <div style={{ background: "#ff604f", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 32, color: "#fff" }}>Статья не найдена</p>
      </div>
    );
  }

  return (
    <div style={{ background: "#ff604f", minHeight: "100vh", fontFamily: "'Coolvetica:Regular', sans-serif" }}>
      {/* Hero */}
      <div style={{ position: "relative", width: "100%", height: "clamp(300px, 55vh, 600px)", overflow: "hidden" }}>
        <img
          src={article.image}
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 100%)" }} />

        {/* Back button */}
        <motion.button
          onClick={() => navigate(-1)}
          whileHover={{ x: -4 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          style={{ position: "absolute", top: 36, left: 48, background: "rgba(255,255,255,0.18)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 40, padding: "10px 28px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
        >
          <span style={{ color: "#fff", fontSize: 20, lineHeight: 1 }}>←</span>
          <span style={{ color: "#fff", fontSize: 18, letterSpacing: "-0.18px" }}>назад</span>
        </motion.button>

        {/* Title & date in hero */}
        <div style={{ position: "absolute", bottom: 48, left: "50%", transform: "translateX(-50%)", width: "min(860px, 90%)" }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            style={{ color: "rgba(255,255,255,0.65)", fontSize: 18, letterSpacing: "-0.18px", marginBottom: 12 }}
          >
            {article.date}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}
            style={{ color: "#fff", fontSize: "clamp(32px, 5vw, 62px)", lineHeight: 1.05, letterSpacing: "-0.6px", margin: 0, textTransform: "uppercase" }}
          >
            {article.title}
          </motion.h1>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "64px 48px 100px" }}>
        {article.paragraphs.map((para, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 + i * 0.07 }}
            style={{
              color: i === 2 && article.paragraphs.length > 4 ? "#fff" : "rgba(255,255,255,0.88)",
              fontSize: i === 0 ? 26 : 22,
              lineHeight: 1.55,
              letterSpacing: "-0.22px",
              marginBottom: 28,
              fontWeight: i === 0 ? "normal" : "normal",
            }}
          >
            {para}
          </motion.p>
        ))}

        {/* Back link at bottom */}
        <motion.button
          onClick={() => navigate("/", { state: { scrollToNews: true } })}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          whileHover={{ x: -4 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          style={{ marginTop: 24, background: "rgba(255,255,255,0.18)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 40, padding: "12px 32px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
        >
          <span style={{ color: "#fff", fontSize: 20 }}>←</span>
          <span style={{ color: "#fff", fontSize: 20, letterSpacing: "-0.2px" }}>вернуться к новостям</span>
        </motion.button>
      </div>

      {/* Footer */}
      <footer style={{ position: "relative", overflow: "hidden", paddingBottom: 48 }}>
        {/* Large logo watermark */}
        <div
          onClick={() => navigate("/")}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", height: 220, opacity: 0.15, pointerEvents: "auto" }}
        >
          <div style={{ transform: "rotate(90deg)" }}>
            <img alt="" style={{ height: 400, width: "auto" }} src={imgLogoLarge} />
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", padding: "24px clamp(24px, 5vw, 80px) 0" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
            <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: "clamp(16px, 2vw, 24px)", color: "#fff", letterSpacing: "-0.2px", margin: 0 }}>© Storm, 2026</p>
            <div style={{ display: "flex", gap: "clamp(16px, 3vw, 32px)", flexWrap: "wrap", justifyContent: "center" }}>
              {(["о нас", "продукция", "отзывы"] as const).map(l => (
                <p key={l} onClick={() => navigate("/")} style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: "clamp(14px, 1.8vw, 22px)", color: "rgba(255,255,255,0.8)", letterSpacing: "-0.18px", margin: 0, cursor: "pointer" }}>{l}</p>
              ))}
            </div>
            <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: "clamp(12px, 1.4vw, 18px)", color: "rgba(255,255,255,0.5)", letterSpacing: "-0.14px", margin: 0 }}>политика конфиденциальности</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
