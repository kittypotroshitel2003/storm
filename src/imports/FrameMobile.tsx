import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, type Variants } from "motion/react";
import { useNavigate, useLocation } from "react-router";
import { articles, NEWS_IMAGES } from "../data/newsArticles";

function scrollToSection(designY: number) {
  const scale = window.innerWidth / 360;
  window.scrollTo({ top: designY * scale, behavior: "smooth" });
}

// ── SVG vector assets (crisp at any resolution) ──────────────────────────────
import _imgLogo   from "@/assets/mob_elements_v2.svg";
import _imgLogoLg from "@/assets/mob_logo_large_v2.svg";
import _el1       from "@/assets/mob_ellipse1_v2.svg";
import _el2       from "@/assets/mob_ellipse2_v2.svg";
import _el3       from "@/assets/mob_ellipse3_v2.svg";
import _el4       from "@/assets/mob_ellipse4_v2.svg";
import _buyText   from "@/assets/mob_logo_v2.svg";
import _logoMark  from "@/assets/mob_img24v_v2.svg";
import _burger    from "@/assets/mob_hamburger_v2.svg";
import _i8v       from "@/assets/mob_img8v_v2.svg";
import _i9v       from "@/assets/mob_img9v_v2.svg";
import _i10v      from "@/assets/mob_img10v_v2.svg";
import _vec51     from "@/assets/mob_vec51_v2.svg";
import _grp4      from "@/assets/mob_group4_v2.svg";
import _starEyes  from "@/assets/mob_img38_star_eyes.svg";
import _dots12    from "@/assets/mob_group12_v2.svg";
import _dots13    from "@/assets/mob_group13_v2.svg";
import _podpisait from "@/assets/podpisait.svg";

// ── High-quality webp raster assets ──────────────────────────────────────────
import _img4bg   from "@/assets/mob_img4_bg_hq.webp";
import _ice      from "@/assets/mob_img25_ice_hq.webp";
import _splash   from "@/assets/mob_img26_splash_hq.webp";
import _img41    from "@/assets/mob_img41_hq.webp";
import _fr17     from "@/assets/mob_fr17_hq.webp";
import _fr18     from "@/assets/mob_fr18_hq.webp";
import _fr19     from "@/assets/mob_fr19_hq.webp";
import _fr20     from "@/assets/mob_fr20_hq.webp";
import _decorFrm from "@/assets/mob_decor_form.webp";
import _arrow    from "@/assets/mob_send_arrow.webp";
import _img11    from "@/assets/mob_img11.webp";
import _img20    from "@/assets/mob_img20.webp";
import _img13    from "@/assets/mob_img13.webp";
import _img12    from "@/assets/mob_img12.webp";
import _av1      from "@/assets/mob_av1_hq.webp";
import _av2      from "@/assets/mob_av2_hq.webp";
import _av3      from "@/assets/mob_av3_hq.webp";
import _bottle     from "@/assets/mob_bottle_hq.webp";
import _cardIce      from "@/assets/mob_card_ice.png";
import _cardIceBlur  from "@/assets/mob_card_ice_blur.png";
import _img17ice          from "@/assets/ice_cube_clear.png";
import _img27ice          from "@/assets/ice_cube_clear.png";
import _img30orangeSlice  from "@/assets/mob_img30_orange_slice.png";
import _cardDrops    from "@/assets/mob_card_drops.png";
import _cardMintIce  from "@/assets/mob_card_mint_ice.png";
import _cardMint     from "@/assets/mob_card_mint.png";
import _orangeSplash from "@/assets/mob_orange_splash.png";
import _mintSplashAlpha from "@/assets/8e96d43a3cccf221275599b7b4619849ac5e7233.webp";
import _img29orange from "@/assets/mob_img29_orange_hq.webp";
import _img31ckLg   from "@/assets/mob_img31_ck_lg_hq.webp";
import _img33       from "@/assets/mob_img33_hq.webp";
import _cream35     from "@/assets/cream_swirl_35.png";
import _cream36     from "@/assets/cream_swirl_36.png";
import _rect1    from "@/assets/mob_rect1_hq.webp";
import _img7     from "@/assets/mob_img7_hq.webp";
import _b2501    from "@/assets/mob_b2501_hq.webp";
import _b2502    from "@/assets/mob_b2502_hq.webp";
import _b2503    from "@/assets/mob_b2503_hq.webp";
import _bvk1     from "@/assets/mob_bvk1_hq.webp";

const F    = "'Coolvetica:Regular', sans-serif";
const FC   = "'Coolvetica:Condensed_Regular', sans-serif";
const CORAL = "#ff604f";

export const MOBILE_CANVAS_HEIGHT = 4350;

// ── Product card data ─────────────────────────────────────────────────────────
const PRODUCTS = [
  { name: "cola classic", sub: "насыщенный классический вкус", vol: "250 мл", price: "40₽", img: _bottle, imgH: "123.65%", imgL: "-74.17%", imgT: "-9.64%", imgW: "248.71%" },
  { name: "cola zero",    sub: "классика без сахара",         vol: "250 мл", price: "40₽", img: _b2501,  imgH: "122.93%", imgL: "-75.38%", imgT: "-9.29%", imgW: "250.75%" },
  { name: "cola orange",  sub: "кола и апельсин",             vol: "250 мл", price: "40₽", img: _b2502,  imgH: "122.01%", imgL: "-72.81%", imgT: "-8.74%", imgW: "245.61%" },
  { name: "мохито",       sub: "Кола с прохладным мятным акцентом", vol: "250 мл", price: "40₽", img: _bvk1,   imgH: "123.88%", imgL: "-76.13%", imgT: "-16.7%", imgW: "252.25%" },
  { name: "чизкейк\nклубничный", sub: "кремово-клубничная сладость", vol: "250 мл", price: "40₽", img: _b2503, imgH: "124.1%", imgL: "-69.46%", imgT: "-17.02%", imgW: "245.81%", subTop: 291 },
];

type IceCubeConfig = { src?: string; left: number; top: number; width: number; rotate: number };
type DecorConfig   = { src: string; left: number; top: number; width: number; rotate: number; scaleY?: number; height?: number; imgCrop?: { left: string; width: string } };
type CardVisual    = { splash: string; splashLeft: number; splashTop: number; splashWidth: number; splashRotate: number; splashScaleY?: number; splashBlend?: string; cubes: IceCubeConfig[]; decors: DecorConfig[] };

const CARD_VISUALS: CardVisual[] = [
  // 0 — Cola Classic
  { splash: _splash, splashLeft: -23.86, splashTop: -74.18, splashWidth: 359, splashRotate: 4.71,
    cubes: [
      { src: _img17ice, left: 21,  top: 16,  width: 66, rotate: 142 },
      { src: _img17ice, left: 6,   top: 112, width: 62, rotate: 121 },
      { src: _img17ice, left: 208, top: 152, width: 60, rotate: 53  },
    ],
    decors: [
      { src: _cardDrops, left: 188, top: 22, width: 38, rotate: 15 },
    ] },
  // 1 — Cola Zero
  { splash: _splash, splashLeft: -23.86, splashTop: -74.18, splashWidth: 359, splashRotate: -9,
    cubes: [
      { src: _img17ice, left: 18,  top: 56,  width: 62, rotate: 128  },
      { src: _img17ice, left: 196, top: 50,  width: 48, rotate: -174 },
      { src: _img17ice, left: 58,  top: 192, width: 62, rotate: 118  },
    ],
    decors: [
      { src: _cardDrops, left: 175, top: 20, width: 36, rotate: -12 },
    ] },
  // 2 — Cola Orange
  { splash: _orangeSplash, splashLeft: -30, splashTop: -60, splashWidth: 340, splashRotate: -15,
    cubes: [
      { src: _img17ice, left: 10,  top: 78,  width: 70, rotate: 57 },
      { src: _img17ice, left: 195, top: 148, width: 62, rotate: 80 },
    ],
    decors: [
      { src: _img29orange,       left: 25,  top: 140, width: 110, rotate: 155 },
      { src: _cardDrops,         left: 230, top: 82,  width: 40,  rotate: -83 },
      { src: _img30orangeSlice,  left: 196, top: 60,  width: 68,  rotate: -83 },
    ] },
  // 3 — Мохито
  { splash: _mintSplashAlpha, splashLeft: -12, splashTop: -70, splashWidth: 280, splashRotate: -5,
    cubes: [
      { src: _img17ice, left: 0,   top: 78,  width: 78, rotate: 25  },
      { src: _img27ice, left: 22,  top: 178, width: 38, rotate: 70  },
      { src: _img17ice, left: 192, top: 138, width: 72, rotate: -38 },
    ],
    decors: [
      { src: _cardMint, left: -5,  top: 18, width: 88, rotate: -12 },
      { src: _cardMint, left: 197, top: 20, width: 84, rotate: 165 },
    ] },
  // 4 — Чизкейк
  { splash: _img31ckLg, splashLeft: -55, splashTop: -100, splashWidth: 370, splashRotate: -20,
    cubes: [],
    decors: [
      { src: _img12,   left: 5,   top: 38,  width: 82, rotate: -11 },
      { src: _cream36, left: -5,  top: 155, width: 90, rotate: -12 },
      { src: _img33,   left: 192, top: 110, width: 80, rotate: 19  },
      { src: _cream35, left: 195, top: 62,  width: 75, rotate: -10 },
    ] },
];

const NEWS_IMGS = [_fr17, _fr18, _fr19, _fr20];

type FormKey = "name" | "email" | "phone" | "company";
const FORM_FIELDS: { ph: string; tp: string; key: FormKey }[] = [
  { ph: "имя",      tp: "text",  key: "name"    },
  { ph: "почта",    tp: "email", key: "email"   },
  { ph: "телефон",  tp: "tel",   key: "phone"   },
  { ph: "компания", tp: "text",  key: "company" },
];
const getFieldError = (key: FormKey, val: string): string | null => {
  if (key === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "неверный формат";
  if (key === "phone" && val && !/^[\d\s+\-()]{7,}$/.test(val.trim())) return "неверный формат";
  if (key !== "company" && !val.trim()) return "обязательное";
  return null;
};

function MobileSuccessPopup({ onClose }: { onClose: () => void }) {
  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)",
      }}
    >
      <motion.div
        initial={{ scale: 0.82, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 12 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        onClick={e => e.stopPropagation()}
        style={{
          background: CORAL, borderRadius: 28,
          padding: "44px 36px 40px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 20,
          boxShadow: "0 24px 64px rgba(255,96,79,0.35), 0 0 0 1px rgba(255,255,255,0.15)",
          minWidth: 280, maxWidth: 320,
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 340, damping: 18, delay: 0.12 }}
          style={{
            width: 72, height: 72, borderRadius: "50%", background: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          }}
        >
          <span style={{ color: CORAL, fontSize: 36, lineHeight: 1, fontFamily: "sans-serif" }}>✓</span>
        </motion.div>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontFamily: F, fontSize: 32, color: "#fff", textTransform: "uppercase",
            letterSpacing: "-0.32px", margin: "0 0 10px", lineHeight: 1 }}>Отправлено!</p>
          <p style={{ fontFamily: F, fontSize: 16, color: "rgba(255,255,255,0.82)",
            letterSpacing: "-0.16px", margin: 0, lineHeight: 1.55 }}>
            Мы свяжемся с вами<br />в ближайшее время
          </p>
        </div>
        <button
          onClick={onClose}
          style={{
            marginTop: 6, background: "#fff", border: "none", borderRadius: 40,
            padding: "12px 36px", cursor: "pointer",
            fontFamily: F, fontSize: 20, color: CORAL, letterSpacing: "-0.2px",
          }}
        >
          закрыть
        </button>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default function FrameMobile() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [formHovered, setFormHovered] = useState(false);
  const [buyTapped, setBuyTapped] = useState(false);
  const [formValues, setFormValues] = useState<Record<FormKey, string>>({ name: "", email: "", phone: "", company: "" });
  const [formFocus, setFormFocus] = useState<FormKey | null>(null);
  const [formAttempted, setFormAttempted] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  useEffect(() => {
    const state = location.state as { scrollToNews?: boolean } | null;
    if (state?.scrollToNews) {
      requestAnimationFrame(() => {
        const scale = window.innerWidth / 360;
        window.scrollTo({ top: 2554 * scale });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);
  const [cardIdx, setCardIdx] = useState(0);
  const [reviewPositions, setReviewPositions] = useState<("front"|"middle"|"back")[]>(["front","middle","back"]);
  const grad = "linear-gradient(to bottom,#fff 0%,#FFCFCF 100%)";

  const handleSubmit = () => {
    setFormAttempted(true);
    const hasErrors = (["name", "email", "phone"] as const).some(k => !!getFieldError(k, formValues[k]));
    if (hasErrors) {
      setShakeKey(k => k + 1);
    } else {
      setFormSuccess(true);
      setFormValues({ name: "", email: "", phone: "", company: "" });
      setFormAttempted(false);
    }
  };

  const reviews = [
    { author: "Даниил О.",  text: "Думал обычная газировка, но вкус реально отличается. И дизайн тоже цепляет.", avatar: _av3 },
    { author: "Алексей К.", text: "Вкус прям насыщенный, не водянистый. Газировка ощущается нормально, как надо.", avatar: _av2 },
    { author: "Марина С.",  text: "Берём уже не первый раз. Нравится, что вкус не «химозный», а более чистый.", avatar: _av1 },
  ];

  const shuffleReviews = () =>
    setReviewPositions(prev => { const n = [...prev] as typeof prev; n.unshift(n.pop()!); return n; });

  const prevCard = () => setCardIdx(i => Math.max(0, i - 1));
  const nextCard = () => setCardIdx(i => Math.min(PRODUCTS.length - 1, i + 1));

  return (
    <div style={{ position: "relative", width: 360, height: MOBILE_CANVAS_HEIGHT, background: CORAL, overflow: "hidden" }}>

      {/* ══ HERO BACKGROUND ═════════════════════════════════════════════════ */}
      <div style={{ position: "absolute", width: 800, height: 540, left: -220, top: -30, pointerEvents: "none" }}>
        <img alt="" src={_img4bg}
          style={{ position: "absolute", width: "100%", height: "110%", top: "-5%", left: 0, maxWidth: "none" }} />
      </div>

      {/* ══ LOGO ═══════════════════════════════════════════════════════════ */}
      <div
        style={{ position: "absolute", left: 14, top: 16, width: 80, height: 42,
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        <div style={{ transform: "rotate(90deg)" }}>
          <img alt="Storm" src={_imgLogo} style={{ height: 80, width: 42, display: "block" }} />
        </div>
      </div>

      {/* ══ HAMBURGER ══════════════════════════════════════════════════════ */}
      <motion.button
        whileTap={{ scale: 0.82 }}
        onClick={() => setMenuOpen(v => !v)}
        style={{
          position: "absolute", right: 16, top: 18, width: 40, height: 40,
          background: menuOpen ? "rgba(255,255,255,0.18)" : "none",
          border: menuOpen ? "1px solid rgba(255,255,255,0.3)" : "none",
          borderRadius: "50%", padding: 0, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 101, transition: "background 0.2s, border 0.2s",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {menuOpen ? (
            <motion.span
              key="x"
              initial={{ rotate: -60, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 60, opacity: 0 }}
              transition={{ duration: 0.18 }}
              style={{ color: "#fff", fontSize: 28, lineHeight: 1, fontFamily: "sans-serif", display: "block", marginTop: -2 }}
            >×</motion.span>
          ) : (
            <motion.img
              key="burger"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              alt="menu" src={_burger} style={{ width: 26, height: 26 }}
            />
          )}
        </AnimatePresence>
      </motion.button>

      {/* ══ NAV FULLSCREEN OVERLAY ══════════════════════════════════════════ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            style={{
              position: "absolute", top: 0, left: 0, width: 360,
              height: 640, zIndex: 100, overflow: "hidden",
              background: "linear-gradient(150deg, #ff604f 0%, #e0391e 100%)",
              display: "flex", flexDirection: "column",
            }}
          >
            {/* Logo row */}
            <div style={{ padding: "16px 16px 0", flexShrink: 0 }}>
              <div style={{ width: 80, height: 42, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ transform: "rotate(90deg)" }}>
                  <img alt="Storm" src={_imgLogo} style={{ height: 80, width: 42 }} />
                </div>
              </div>
            </div>

            {/* Nav items */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "0 28px", justifyContent: "center" }}>
              {([
                ["о нас", 564],
                ["продукция", 1991],
                ["отзывы", 2554],
                ["сотрудничать", 3460],
              ] as const).map(([label, y], i) => (
                <motion.button
                  key={label}
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.07, type: "spring", stiffness: 380, damping: 28 }}
                  whileTap={{ x: 10, opacity: 0.6 }}
                  onClick={() => { setMenuOpen(false); setTimeout(() => scrollToSection(y), 280); }}
                  style={{
                    background: "transparent", border: "none",
                    borderBottom: "1px solid rgba(255,255,255,0.15)",
                    padding: "15px 0", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                  }}
                >
                  <span style={{
                    fontFamily: F, fontSize: 44, color: "#fff",
                    letterSpacing: "-0.44px", textTransform: "uppercase", lineHeight: 1,
                  }}>{label}</span>
                  <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 20, lineHeight: 1 }}>→</span>
                </motion.button>
              ))}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ HEADLINE ═══════════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, x: "-50%", y: -16 }}
        animate={{ opacity: 1, x: "-50%", y: 0 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.2, 0, 0.2, 1] }}
        style={{ position: "absolute", left: "50%", top: 94,
          textAlign: "center", fontFamily: F, fontSize: 46, color: "#fff",
          letterSpacing: "-0.46px", textTransform: "uppercase", lineHeight: "40.813px", whiteSpace: "nowrap" }}>
        <p style={{ margin: 0 }}>Сильный вкус</p>
        <p style={{ margin: 0 }}>Холодный</p>
        <p style={{ margin: 0 }}>характер</p>
      </motion.div>

      {/* ══ BOTTLE ═════════════════════════════════════════════════════════ */}
      <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 70,
        width: 340, height: 460, display: "flex", alignItems: "flex-start", justifyContent: "center", pointerEvents: "none" }}>
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ rotate: -12.82 }}
        >
          <div style={{ height: 400, width: 300, position: "relative", overflow: "hidden" }}>
            <img alt="" src={_bottle}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", maxWidth: "none" }} />
          </div>
        </motion.div>
      </div>

      {/* ══ BUBBLE 100% — top-left ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.18 }}
        style={{ position: "absolute", left: 6, top: 220 }}>
        <div style={{ position: "relative", width: 106, height: 106 }}>
          <img alt="" src={_el1} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <p style={{ position: "absolute", left: "50%", top: 17, transform: "translateX(-50%)",
            fontFamily: F, fontSize: 38, color: CORAL, letterSpacing: "-0.4px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>100%</p>
          <p style={{ position: "absolute", left: "50%", top: 59, transform: "translateX(-50%)",
            fontFamily: FC, fontSize: 13, color: CORAL, letterSpacing: "-0.13px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>насыщенный вкус</p>
        </div>
      </motion.div>

      {/* ══ BUBBLE SUPER — left-middle ═══════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.3 }}
        style={{ position: "absolute", left: 4, top: 340 }}>
        <div style={{ position: "relative", width: 112, height: 98 }}>
          <img alt="" src={_el2} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <p style={{ position: "absolute", left: "50%", top: 17, transform: "translateX(-50%)",
            fontFamily: F, fontSize: 33, color: CORAL, letterSpacing: "-0.33px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>SUPER</p>
          <p style={{ position: "absolute", left: "50%", top: 52, transform: "translateX(-50%)",
            fontFamily: FC, fontSize: 13, color: CORAL, letterSpacing: "-0.13px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>газирование</p>
        </div>
      </motion.div>

      {/* ══ BUBBLE ЯРКИЕ — center-bottom ════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.42 }}
        style={{ position: "absolute", left: 58, top: 452 }}>
        <div style={{ position: "relative", width: 98, height: 96 }}>
          <img alt="" src={_el3} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <p style={{ position: "absolute", left: "50%", top: 16, transform: "translateX(-50%)",
            fontFamily: F, fontSize: 32, color: CORAL, letterSpacing: "-1px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>яркие</p>
          <p style={{ position: "absolute", left: "50%", top: 50, transform: "translateX(-50%)",
            fontFamily: FC, fontSize: 13, color: CORAL, letterSpacing: "-0.13px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>вкусы</p>
        </div>
      </motion.div>

      {/* ══ BUY BUTTON ═════════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.38 }}
        style={{ position: "absolute", left: 168, top: 460, height: 48, width: 184 }}
      >
      <motion.div
        onPointerDown={() => setBuyTapped(true)}
        onPointerUp={() => setBuyTapped(false)}
        onPointerLeave={() => setBuyTapped(false)}
        onPointerCancel={() => setBuyTapped(false)}
        animate={{ scale: buyTapped ? 0.93 : 1 }}
        transition={{ type: "spring", stiffness: 600, damping: 20 }}
        onClick={() => scrollToSection(3460)}
        style={{ width: "100%", height: "100%", cursor: "pointer", position: "relative" }}>
        <div style={{
          position: "absolute", top: 0, right: 0, bottom: 0, left: 52,
          background: buyTapped ? grad : "#fff",
          borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.15s",
        }}>
          <span style={{ color: CORAL, fontFamily: F, fontSize: 22, letterSpacing: "-0.22px" }}>купить</span>
        </div>
        <div style={{
          position: "absolute", top: 0, left: 0, width: 48, height: 48,
          background: buyTapped ? grad : "#fff",
          borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.15s",
        }}>
          <img alt="" src={_logoMark} style={{ width: 24, height: 28, transform: "rotate(-135deg)" }} />
        </div>
      </motion.div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════════
          WHITE SECTION  top-564
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{ position: "absolute", background: "#fff", left: 0, borderRadius: "30px 30px 0 0", top: 564, width: 360, height: 2020, overflow: "hidden" }}>

        {/* О НАС — title */}
        <motion.p
          initial={{ opacity: 0, x: "-50%", y: 48 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 50, width: 332, fontFamily: F, fontSize: 36, color: CORAL, textAlign: "center",
            letterSpacing: "-0.36px", textTransform: "uppercase", lineHeight: "40px", margin: 0, whiteSpace: "pre-wrap" }}>
          {"Почувствуй вкус.\n Почувствуй силу.\n"}<span style={{ color: "#e42d1a" }}>Storm.</span>
        </motion.p>

        {/* О НАС — body text */}
        <motion.div
          initial={{ opacity: 0, x: "-50%", y: 40 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 192, width: 303, fontFamily: F, color: CORAL, textAlign: "center" }}>
          <p style={{ fontSize: 20, letterSpacing: "-0.32px", lineHeight: 1, margin: 0 }}>
            Мы делаем газировку, которая ощущается иначе. Яркий вкус, сильная газация и характер, который чувствуется с первого глотка.
          </p>
          <p style={{ fontSize: 12, letterSpacing: "-0.12px", lineHeight: 1.3, marginTop: 16, marginBottom: 0 }}>
            Холодная, насыщенная, живая.<br />Такой должна быть настоящая газировка.
          </p>
        </motion.div>

        {/* О НАС — photos */}
        <motion.div
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 20, top: 353.49, width: 245.846, height: 175.028,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: "rotate(-4.53deg)", width: 234.169, height: 157.013, overflow: "hidden", position: "relative" }}>
            <img alt="" src={_rect1} loading="lazy"
              style={{ position: "absolute", height: "104.37%", left: "-2.45%", top: "-4.37%", width: "104.9%", maxWidth: "none" }} />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 191.7, top: 389.94, width: 151.192, height: 188.116,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: "rotate(9.89deg)", width: 123.94, height: 169.34, overflow: "hidden", position: "relative" }}>
            <img alt="" src={_img7} loading="lazy"
              style={{ position: "absolute", height: "100%", left: "-61.42%", top: "1.12%", width: "205.28%", maxWidth: "none" }} />
          </div>
        </motion.div>

        {/* ПОЧЕМУ ВЫБИРАЮТ — title */}
        <motion.p
          initial={{ opacity: 0, x: "-50%", y: 48 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 638, width: 332, fontFamily: F, fontSize: 36, color: CORAL, textAlign: "center",
            letterSpacing: "-0.36px", textTransform: "uppercase", lineHeight: "40px", margin: 0 }}>
          почему выбирают именно <span style={{ color: "#e42d1a" }}>Storm</span>
        </motion.p>

        {/* ADVANTAGE CARDS */}
        <AdvCard rotate={-3.37} left={108} top={800}   w={227} h={140}
          iconSrc={_i8v} iconLeft={172} iconTop={758}  iconSize={94}
          title="Насыщенный вкус"   sub="глубокий, живой, только с натуральными ингредиентами" delay={0} />
        <AdvCard rotate={8.47}  left={12}  top={1002.5} w={236} h={158}
          iconSrc={_i9v} iconLeft={89}  iconTop={975}  iconSize={101} iconH={97}
          title="Сильная газация"   sub="плотные пузырьки, которые ощущаются" delay={0.1} />
        <AdvCard rotate={1.77}  left={110} top={1233}   w={224} h={134}
          iconSrc={_i10v} iconLeft={176} iconTop={1187} iconSize={92}
          title="Своя палитра вкусов" sub="от классики до ярких сочетаний" fs={19.848} delay={0.2} />

        {/* Decorative curve 1 — left, between card 1 and card 2 */}
        <div style={{ position: "absolute", left: -40, top: 835, width: 190, height: 184,
          display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          <div style={{ transform: "rotate(-40.56deg)", width: 160, height: 105, position: "relative" }}>
            <img alt="" src={_vec51} loading="lazy"
              style={{ position: "absolute", inset: "-2% -1.5%", width: "103%", height: "104%", maxWidth: "none" }} />
          </div>
        </div>
        {/* Decorative curve 2 — right, between card 2 and card 3 */}
        <div style={{ position: "absolute", left: 231, top: 1126, width: 92, height: 107,
          display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          <div style={{ transform: "rotate(-173.83deg)", width: 82, height: 99, position: "relative" }}>
            <img alt="" src={_grp4} loading="lazy"
              style={{ position: "absolute", inset: "-2.5% -3%", width: "106%", height: "105%", maxWidth: "none" }} />
          </div>
        </div>

        {/* ВЫБЕРИ СВОЙ STORM — title */}
        <motion.p
          initial={{ opacity: 0, x: "-50%", y: 48 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 1427, fontFamily: F, fontSize: 36, color: CORAL, textAlign: "center",
            letterSpacing: "-0.36px", textTransform: "uppercase", whiteSpace: "nowrap", margin: 0, lineHeight: "40px" }}>
          выбери свой <span style={{ color: "#e42d1a" }}>Storm</span>
        </motion.p>

        {/* ── PRODUCT CARD CAROUSEL ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 56 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 0, top: 1540, width: 360 }}>
        <div style={{ width: 360, clipPath: "inset(-150px 0 0 0)" as any }}>
          <motion.div
            drag="x"
            dragConstraints={{ left: -(PRODUCTS.length - 1) * 360, right: 0 }}
            dragElastic={0.08}
            animate={{ x: -cardIdx * 360 }}
            transition={{ type: "spring", stiffness: 300, damping: 35 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) nextCard();
              else if (info.offset.x > 60) prevCard();
            }}
            style={{ display: "flex", cursor: "grab", width: PRODUCTS.length * 360 }}
          >
            {PRODUCTS.map((p, i) => (
              <div key={i} style={{ flexShrink: 0, width: 360 }}>
                <ProductCardMobile product={p} visual={CARD_VISUALS[i]} />
              </div>
            ))}
          </motion.div>
        </div>
        </motion.div>

        {/* Product dots */}
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 1960 }}>
          <ProductDots total={PRODUCTS.length} current={cardIdx} />
        </div>

      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          CORAL SECTION 2  top-2897
          "ПОПРОБУЙ САМ" / REVIEWS  +  "БУДЬТЕ В КУРСЕ" / NEWS
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{ position: "absolute", background: CORAL, left: "50%", transform: "translateX(-50%)",
        overflow: "hidden", borderRadius: 30, top: 2554, width: 360, height: 930 }}>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, x: "-50%", y: 40 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 40, fontFamily: F, fontSize: 36, color: "#fff", textAlign: "center",
            letterSpacing: "-0.36px", textTransform: "uppercase", lineHeight: "40px", whiteSpace: "nowrap", margin: 0 }}>
          попробуй сам
        </motion.p>

        {/* ── DRAGGABLE GLASS REVIEW CARDS ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: "-50%", y: 48 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 110, width: 214, height: 300, overflow: "visible" }}>
          {reviews.map((r, i) => (
            <GlassReviewCard
              key={i}
              position={reviewPositions[i]}
              onShuffle={shuffleReviews}
              author={r.author}
              text={r.text}
              avatar={r.avatar}
            />
          ))}
        </motion.div>

        {/* Drag hint */}
        <div style={{ position: "absolute", top: 430, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <motion.div
            animate={{ x: [-18, 18, -18] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{ display: "flex", alignItems: "center", gap: 10 }}
          >
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: 0.4 }}
              style={{ color: "rgba(255,255,255,0.75)", fontSize: 24, lineHeight: 1 }}>←</motion.span>
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: 0.4 }}
              style={{ color: "rgba(255,255,255,0.75)", fontSize: 24, lineHeight: 1 }}>→</motion.span>
          </motion.div>
          <p style={{ fontFamily: F, fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: "-0.14px", margin: 0 }}>
            потяни карточку
          </p>
        </div>

        {/* NEWS — Title */}
        <motion.p
          initial={{ opacity: 0, x: "-50%", y: 40 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 520, fontFamily: F, fontSize: 36, color: "#fff", textAlign: "center",
            letterSpacing: "-0.36px", textTransform: "uppercase", lineHeight: "40px", whiteSpace: "nowrap", margin: 0 }}>
          будьте в курсе
        </motion.p>

        {/* NEWS — horizontal scrollable cards */}
        <div
          className="hide-scrollbar"
          style={{ position: "absolute", left: 0, top: 580, width: 360,
            overflowX: "auto", display: "flex", gap: 14, padding: "4px 4px 8px 16px",
            WebkitOverflowScrolling: "touch" as React.CSSProperties["WebkitOverflowScrolling"] }}
        >
          {articles.map((a, i) => (
            <NewsCard key={i} article={a} fallbackImg={NEWS_IMGS[i % NEWS_IMGS.length]} />
          ))}
        </div>

        {/* Dots decor */}
        <div style={{ position: "absolute", left: 137, top: 920, width: 86, height: 10 }}>
          <img alt="" src={_dots13} loading="lazy" style={{ width: "100%", height: "100%" }} />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          FORM + FOOTER  top-4410
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{ position: "absolute", left: 0, top: 3460, width: 360, background: CORAL,
        padding: "48px 24px 0", boxSizing: "border-box" as React.CSSProperties["boxSizing"], overflow: "hidden" }}>

        <motion.h2
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ fontFamily: F, fontSize: 40, color: "#fff", letterSpacing: "-0.4px",
            textTransform: "uppercase", lineHeight: 1.0, textAlign: "center", margin: "0 0 28px" }}>
          хотите<br />сотрудничать?
        </motion.h2>

        {/* Success popup portaled to body */}
        <AnimatePresence>
          {formSuccess && <MobileSuccessPopup onClose={() => setFormSuccess(false)} />}
        </AnimatePresence>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {FORM_FIELDS.map(({ ph, tp, key }) => {
            const val = formValues[key];
            const err = formAttempted ? getFieldError(key, val) : null;
            const isFocused = formFocus === key;
            const bc = err ? "rgba(255,220,160,1)" : (isFocused || val) ? "#fff" : "rgba(255,255,255,0.5)";
            return (
              <motion.div
                key={`${key}-${shakeKey}`}
                style={{ position: "relative" }}
                animate={err ? { x: [0, -9, 9, -5, 5, 0] } : { x: 0 }}
                transition={{ duration: 0.38 }}
              >
                <div aria-hidden="true" style={{ position: "absolute", inset: 0, border: `2px solid ${bc}`, borderRadius: 70, pointerEvents: "none", transition: "border-color 0.2s" }} />
                <input
                  type={tp}
                  placeholder={ph}
                  value={val}
                  onChange={e => setFormValues(prev => ({ ...prev, [key]: e.target.value }))}
                  onFocus={() => setFormFocus(key)}
                  onBlur={() => setFormFocus(null)}
                  className="placeholder:text-white placeholder:opacity-50"
                  style={{ width: "100%", background: "transparent", border: "none", outline: "none",
                    padding: "15px 24px", borderRadius: 70, color: "#fff", fontSize: 20,
                    fontFamily: F, letterSpacing: "-0.2px", boxSizing: "border-box" as React.CSSProperties["boxSizing"] }}
                />
                {err && (
                  <p style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)",
                    fontFamily: F, fontSize: 12, color: "rgba(255,220,160,1)", margin: 0, pointerEvents: "none" }}>
                    {err}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

              <div style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}>
                <div
                  onMouseEnter={() => setFormHovered(true)}
                  onMouseLeave={() => setFormHovered(false)}
                  onClick={handleSubmit}
                  style={{ position: "relative", width: 260, height: 60, cursor: "pointer" }}
                >
                  <motion.div
                    animate={{ x: formHovered ? -8 : 0 }}
                    transition={{ type: "spring", stiffness: 600, damping: 15 }}
                    style={{
                      position: "absolute", top: 0, right: 0, bottom: 0, left: 68,
                      background: formHovered ? grad : "#fff",
                      borderRadius: 49, display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "background 0.2s",
                    }}
                  >
                    <span style={{ color: CORAL, fontFamily: F, fontSize: 22, letterSpacing: "-0.22px" }}>отправить</span>
                  </motion.div>
                  <div style={{
                    position: "absolute", top: 0, left: 0, width: 60, height: 60,
                    background: formHovered ? grad : "#fff",
                    borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "background 0.2s",
                  }}>
                    <motion.img
                      animate={{ rotate: formHovered ? -65 : -135 }}
                      transition={{ type: "spring", stiffness: 600, damping: 15 }}
                      alt="" src={_arrow} style={{ width: 30, height: 30 }} />
                  </div>
                </div>
              </div>

        {/* Storm logo + floating decoration */}
        <div style={{ position: "relative", width: "100%", height: 180, marginBottom: 12, overflow: "visible", cursor: "pointer" }}
          onClick={() => navigate("/")}>
          {/* Rotated logo: height=340 → visual width=340px, visual height≈174px */}
          <div style={{
            position: "absolute", left: "50%", top: "50%",
            transform: "translate(-50%, -50%) rotate(90deg)",
            height: 340, width: "auto"
          }}>
            <img src={_imgLogoLg} alt="Storm" style={{ height: 340, width: "auto", display: "block" }} />
          </div>
          {/* Floating star-eyes decoration */}
          <motion.img
            src={_starEyes} alt=""
            animate={{ y: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
            style={{ position: "absolute", right: 12, top: -30, width: 90, height: 90 }}
          />
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", padding: "18px 0 50px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <p style={{ fontFamily: F, fontSize: 18, color: "#fff", letterSpacing: "-0.18px", margin: 0 }}>© Storm, 2026</p>
          <div style={{ display: "flex", gap: 20 }}>
            {([["о нас", 564],["продукция", 1991],["отзывы", 2554]] as const).map(([l, y]) => (
              <button key={l} onClick={() => scrollToSection(y)}
                style={{ background: "none", border: "none", color: "rgba(255,255,255,0.75)",
                  fontFamily: F, fontSize: 16, cursor: "pointer", padding: 0, letterSpacing: "-0.16px" }}>{l}</button>
            ))}
          </div>
          <p style={{ fontFamily: F, fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: "-0.13px", margin: 0 }}>
            политика конфиденциальности
          </p>
          <a href="https://podpisait.ru/" target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 7, textDecoration: "none", opacity: 0.65 }}>
            <span style={{ fontFamily: F, fontSize: 13, color: "#fff", letterSpacing: "-0.13px" }}>разработано</span>
            <img src={_podpisait} alt="Подписайт" style={{ height: 16, width: "auto" }} />
          </a>
        </div>
      </div>

    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function AdvCard({ rotate, left, top, w, h, iconSrc, iconLeft, iconTop, iconSize, iconH, title, sub, fs = 20.642, delay = 0 }: {
  rotate: number; left: number; top: number; w: number; h: number;
  iconSrc: string; iconLeft: number; iconTop: number; iconSize: number; iconH?: number;
  title: string; sub: string; fs?: number; delay?: number;
}) {
  const CORAL = "#ff604f";
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 56 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay, ease: [0.2, 0, 0.2, 1] }}
        style={{ position: "absolute", left, top, width: w, height: h,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `rotate(${rotate}deg)` }}>
          <div style={{ background: CORAL, height: 127, overflow: "hidden", position: "relative", borderRadius: 7.145, width: 220 }}>
            <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 46,
              fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: fs, color: "#fff",
              textAlign: "center", letterSpacing: "-0.21px", textTransform: "uppercase",
              whiteSpace: "nowrap", lineHeight: "36px", margin: 0 }}>{title}</p>
            <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 79, width: 174,
              fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 11.512,
              color: "rgba(255,255,255,0.75)", textAlign: "center", letterSpacing: "-0.12px", margin: 0 }}>{sub}</p>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 36 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.08, type: "spring", stiffness: 300, damping: 20 }}
        style={{ position: "absolute", left: iconLeft, top: iconTop,
          width: iconSize, height: iconH ?? iconSize, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `rotate(${rotate}deg)`, width: iconSize * 0.95, height: (iconH ?? iconSize) * 0.95, position: "relative" }}>
          <img alt="" src={iconSrc} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        </div>
      </motion.div>
    </>
  );
}

// Product card — pixel-accurate to Figma node 329:496 (281.414 × 385.596px)
function ProductCardMobile({ product, visual }: { product: typeof PRODUCTS[0]; visual: CardVisual }) {
  const CORAL = "#ff604f";
  const F     = "'Coolvetica:Regular', sans-serif";

  return (
    <div style={{ width: 360, display: "flex", justifyContent: "center",
      padding: "0 39px", boxSizing: "border-box" }}>
      <div style={{ width: 281.414, height: 385.596, position: "relative",
        clipPath: "inset(-150px 0 0 0)" as any }}>

        {/* z=1: coral bg */}
        <div style={{ position: "absolute", inset: 0, background: CORAL, borderRadius: 15.833, zIndex: 1 }} />

        {/* z=2: flavor splash — overflows above */}
        <div style={{ position: "absolute",
          left: visual.splashLeft, top: visual.splashTop,
          width: visual.splashWidth, height: visual.splashWidth,
          transform: `rotate(${visual.splashRotate}deg) scaleY(${visual.splashScaleY ?? 1})`,
          transformOrigin: "center",
          pointerEvents: "none", zIndex: 2 }}>
          <img alt="" src={visual.splash} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: (visual.splashBlend ?? "normal") as any }} />
        </div>

        {/* z=3: flavor decorations (oranges, mint, cream, etc.) */}
        {visual.decors.map((d, i) => (
          <div key={i} style={{ position: "absolute", left: d.left, top: d.top,
            width: d.width, ...(d.height !== undefined ? { height: d.height } : {}),
            overflow: d.imgCrop ? "hidden" : "visible",
            transform: `rotate(${d.rotate}deg) scaleY(${d.scaleY ?? 1})`,
            transformOrigin: "center", pointerEvents: "none", zIndex: 3 }}>
            {d.imgCrop
              ? <img alt="" src={d.src} loading="lazy" style={{ position: "absolute", top: 0, left: d.imgCrop.left, width: d.imgCrop.width, height: "100%", maxWidth: "none" }} />
              : <img alt="" src={d.src} loading="lazy" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
            }
          </div>
        ))}

        {/* z=3: ice cubes — standalone image, no crop */}
        {visual.cubes.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: c.left, top: c.top,
            transform: `rotate(${c.rotate}deg)`,
            transformOrigin: "center", pointerEvents: "none", zIndex: 3 }}>
            <img alt="" src={c.src ?? _ice} loading="lazy" style={{ width: c.width, height: "auto", objectFit: "contain" }} />
          </div>
        ))}

        {/* z=4: bottle */}
        <div style={{ position: "absolute", left: 81.6, top: -25,
          width: 120.191, height: 255.137,
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 4 }}>
          <div style={{ transform: "rotate(-6.18deg)", flexShrink: 0 }}>
            <div style={{ width: 94.19, height: 246.424, position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                <img alt="" src={product.img} loading="lazy"
                  style={{ position: "absolute", height: product.imgH, left: product.imgL,
                    top: product.imgT, width: product.imgW, maxWidth: "none" }} />
              </div>
            </div>
          </div>
        </div>

        {/* z=5: text + buy button */}
        <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
          <p style={{ position: "absolute", right: 17, top: 222.27,
            fontFamily: F, fontSize: 17.36, color: "rgba(255,255,255,0.75)",
            letterSpacing: "-0.17px", margin: 0 }}>{product.vol}</p>
          <p style={{ position: "absolute", left: 17, top: 235.09,
            fontFamily: F, fontSize: 28.59, color: "#fff",
            letterSpacing: "-0.29px", textTransform: "uppercase",
            whiteSpace: "pre-line", margin: 0, lineHeight: "23.82px" }}>{product.name}</p>
          <p style={{ position: "absolute", left: 17, top: (product as any).subTop ?? 271.02,
            fontFamily: F, fontSize: 16.34, color: "rgba(255,255,255,0.75)",
            letterSpacing: "-0.16px", margin: 0 }}>{product.sub}</p>
          <p style={{ position: "absolute", left: 18, top: 313.53,
            fontFamily: F, fontSize: 24.51, color: "#fff",
            letterSpacing: "-0.25px", margin: 0 }}>{product.price}</p>
          <motion.div
            whileTap={{ scale: 0.94 } as any}
            onClick={() => scrollToSection(3460)}
            style={{ position: "absolute",
              left: 82, top: 328.72,
              width: 116.757, height: 40.012, background: "#fff",
              borderRadius: 23.82,
              display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ fontFamily: F, fontSize: 19, color: CORAL, letterSpacing: "-0.19px" }}>купить</span>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

function ProductDots({ total, current }: { total: number; current: number }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} style={{
          width: i === current ? 20 : 8, height: 8, borderRadius: 4,
          background: i === current ? "#ff604f" : "#FFCFCF",
          transition: "all 0.3s ease",
        }} />
      ))}
    </div>
  );
}

function GlassReviewCard({ position, onShuffle, author, text, avatar }: {
  position: "front" | "middle" | "back";
  onShuffle: () => void;
  author: string;
  text: string;
  avatar: string;
}) {
  const isFront = position === "front";
  const F = "'Coolvetica:Regular', sans-serif";

  return (
    <motion.div
      style={{
        position: "absolute", left: 0, top: 0,
        zIndex: position === "front" ? 3 : position === "middle" ? 2 : 1,
      }}
      animate={{
        rotate: position === "front" ? -8 : position === "middle" ? 0 : 8,
        x: position === "front" ? "0%" : position === "middle" ? "33%" : "66%",
      }}
      drag={isFront}
      dragElastic={0.35}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onDragEnd={(_, info) => { if (info.offset.x < -60) onShuffle(); }}
      transition={{ duration: 0.35 }}
    >
      <div
        className={isFront ? "cursor-grab active:cursor-grabbing" : ""}
        style={{
          width: 213.699, height: 283.755,
          background: "rgba(255,255,255,0.14)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.25)",
          borderRadius: 24,
          boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          position: "relative",
          overflow: "hidden",
          userSelect: "none",
        }}
      >
        {/* Avatar */}
        <img alt={author} src={avatar}
          style={{ position: "absolute", width: 64, height: 64, borderRadius: "50%", objectFit: "cover",
            left: "50%", transform: "translateX(-50%)", top: 24 }} />
        {/* Stars */}
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 100,
          fontFamily: F, fontSize: 11, color: "#fff", textAlign: "center",
          textTransform: "uppercase", whiteSpace: "nowrap", margin: 0, letterSpacing: "-0.11px" }}>★★★★★</p>
        {/* Text */}
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 122,
          width: 180, fontFamily: F, fontSize: 12, color: "#fff", textAlign: "center",
          letterSpacing: "-0.12px", lineHeight: 1.4, margin: 0 }}>{text}</p>
        {/* Divider */}
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 227,
          width: 180, height: 1, background: "rgba(255,255,255,0.4)" }} />
        {/* Author */}
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 236,
          fontFamily: F, fontSize: 11, color: "#fff", whiteSpace: "nowrap", margin: 0, letterSpacing: "-0.11px" }}>{author}</p>
      </div>
    </motion.div>
  );
}

function NewsCard({ article, fallbackImg }: {
  article: { id: number; title: string; image?: string; paragraphs: string[] };
  fallbackImg: string;
}) {
  const navigate = useNavigate();
  const F = "'Coolvetica:Regular', sans-serif";
  return (
    <div
      onClick={() => navigate(`/news/${article.id}`)}
      style={{ flexShrink: 0, width: 216, height: 275, borderRadius: 7.647, overflow: "hidden",
        position: "relative", cursor: "pointer" }}
    >
      <img alt="" src={article.image || fallbackImg} loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,0.6) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 14px 14px" }}>
        <p style={{ fontFamily: F, fontSize: 13, color: "#fff", letterSpacing: "-0.13px",
          margin: "0 0 4px", lineHeight: 1.3 }}>{article.title}</p>
        <p style={{ fontFamily: F, fontSize: 11, color: "#fff", letterSpacing: "-0.11px", margin: 0 }}>Подробнее →</p>
      </div>
    </div>
  );
}
