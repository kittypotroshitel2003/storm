import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie_consent");
    if (!accepted) setVisible(true);
    const check = () => setIsMobile(window.innerWidth < 480);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie_consent", "declined");
    setVisible(false);
  };

  const F = "'Coolvetica:Regular', sans-serif";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 30 }}
          style={{
            position: "fixed",
            bottom: isMobile ? 12 : 24,
            left: "50%",
            x: "-50%",
            width: isMobile ? "calc(100vw - 24px)" : "min(600px, calc(100vw - 48px))",
            background: "#ff604f",
            border: "1px solid rgba(255,255,255,0.22)",
            borderRadius: isMobile ? 18 : 22,
            padding: isMobile ? "14px 14px 14px 18px" : "18px 20px 18px 28px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "stretch" : "center",
            justifyContent: "space-between",
            gap: isMobile ? 10 : 18,
            zIndex: 9999,
            boxShadow: "0 8px 32px rgba(180, 30, 10, 0.35)",
          }}
        >
          <p style={{
            color: "#fff",
            fontSize: isMobile ? 14 : 16,
            letterSpacing: "-0.15px",
            margin: 0,
            fontFamily: F,
            lineHeight: 1.4,
            flex: 1,
          }}>
            Мы используем cookie для корректной работы сайта и аналитики.
          </p>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <motion.button
              onClick={decline}
              whileTap={{ scale: 0.94 }}
              style={{
                flex: isMobile ? 1 : undefined,
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.45)",
                borderRadius: 40,
                padding: isMobile ? "9px 14px" : "9px 22px",
                cursor: "pointer",
                color: "rgba(255,255,255,0.85)",
                fontSize: isMobile ? 14 : 15,
                fontFamily: F,
                letterSpacing: "-0.15px",
                whiteSpace: "nowrap",
              }}
            >
              отклонить
            </motion.button>
            <motion.button
              onClick={accept}
              whileTap={{ scale: 0.94 }}
              style={{
                flex: isMobile ? 1 : undefined,
                background: "#fff",
                border: "none",
                borderRadius: 40,
                padding: isMobile ? "9px 14px" : "9px 24px",
                cursor: "pointer",
                color: "#ff604f",
                fontSize: isMobile ? 14 : 15,
                fontFamily: F,
                letterSpacing: "-0.15px",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              принять
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
