import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useLocation } from "react-router";
import { articles, NEWS_IMAGES } from "../data/newsArticles";

// ── SVG assets ────────────────────────────────────────────────────────────────
import _imgLogo   from "@/assets/mob_elements_v2.svg";
import _imgLogoLg from "@/assets/mob_logo_large_v2.svg";
import _el1       from "@/assets/mob_ellipse1_v2.svg";
import _el2       from "@/assets/mob_ellipse2_v2.svg";
import _el3       from "@/assets/mob_ellipse3_v2.svg";
import _logoMark  from "@/assets/mob_img24v_v2.svg";
import _i8v       from "@/assets/mob_img8v_v2.svg";
import _i9v       from "@/assets/mob_img9v_v2.svg";
import _i10v      from "@/assets/mob_img10v_v2.svg";
import _starEyes  from "@/assets/mob_img38_star_eyes.svg";
import _dots13    from "@/assets/mob_group13_v2.svg";
import _podpisait from "@/assets/podpisait.svg";

// ── Raster assets ─────────────────────────────────────────────────────────────
import _img4bg   from "@/assets/mob_img4_bg_hq.webp";
import _ice      from "@/assets/mob_img25_ice_hq.webp";
import _splash   from "@/assets/mob_img26_splash_hq.webp";
import _fr17     from "@/assets/mob_fr17_hq.webp";
import _fr18     from "@/assets/mob_fr18_hq.webp";
import _fr19     from "@/assets/mob_fr19_hq.webp";
import _fr20     from "@/assets/mob_fr20_hq.webp";
import _arrow    from "@/assets/mob_send_arrow.webp";
import _av1      from "@/assets/mob_av1_hq.webp";
import _av2      from "@/assets/mob_av2_hq.webp";
import _av3      from "@/assets/mob_av3_hq.webp";
import _bottle     from "@/assets/mob_bottle_hq.webp";
import _ice27          from "@/assets/ice_cube_27.png";
import _img17ice       from "@/assets/ice_cube_clear.png";
import _img27ice       from "@/assets/ice_cube_clear.png";
import _img30orangeSlice  from "@/assets/mob_img30_orange_slice.png";
import _cardDrops    from "@/assets/mob_card_drops.png";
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
import _img12    from "@/assets/mob_img12.webp";

const F    = "'Coolvetica:Regular', sans-serif";
const FC   = "'Coolvetica:Condensed_Regular', sans-serif";
const CORAL = "#ff604f";

export const TABLET_CANVAS_HEIGHT = 3840;
const W = 768;

// ── Section Y positions ───────────────────────────────────────────────────────
const WHITE_TOP  = 590;
const CORAL2_TOP = 2100;
const FORM_TOP   = 2970;

function scrollToSection(designY: number) {
  const scale = window.innerWidth / W;
  window.scrollTo({ top: designY * scale, behavior: "smooth" });
}

// ── Product data ──────────────────────────────────────────────────────────────
const PRODUCTS = [
  { name: "cola classic", sub: "насыщенный классический вкус",       price: "40₽", img: _bottle, imgH: "123.65%", imgL: "-74.17%", imgT: "-9.64%",  imgW: "248.71%" },
  { name: "cola zero",    sub: "классика без сахара",                price: "40₽", img: _b2501,  imgH: "122.93%", imgL: "-75.38%", imgT: "-9.29%",  imgW: "250.75%" },
  { name: "cola orange",  sub: "кола и апельсин",                    price: "40₽", img: _b2502,  imgH: "122.01%", imgL: "-72.81%", imgT: "-8.74%",  imgW: "245.61%" },
  { name: "мохито",       sub: "Кола с прохладным мятным акцентом",  price: "40₽", img: _bvk1,   imgH: "123.88%", imgL: "-76.13%", imgT: "-16.7%",  imgW: "252.25%" },
  { name: "чизкейк\nклубничный", sub: "кремово-клубничная сладость", price: "40₽", img: _b2503,  imgH: "124.1%",  imgL: "-69.46%", imgT: "-17.02%", imgW: "245.81%", subTop: 291 },
];

type IceCubeConfig = { src?: string; left: number; top: number; width: number; rotate: number };
type DecorConfig   = { src: string; left: number; top: number; width: number; rotate: number; scaleY?: number; height?: number; imgCrop?: { left: string; width: string } };
type CardVisual    = { splash: string; splashLeft: number; splashTop: number; splashWidth: number; splashRotate: number; splashScaleY?: number; splashBlend?: string; cubes: IceCubeConfig[]; decors: DecorConfig[] };

const CARD_VISUALS: CardVisual[] = [
  // 0 — Cola Classic  (ice cube 27 for cubes)
  { splash: _splash, splashLeft: -23.86, splashTop: -74.18, splashWidth: 359, splashRotate: 4.71,
    cubes: [
      { src: _ice27, left: 21, top: 16, width: 66, rotate: 142 },
      { src: _ice27, left: 6, top: 112, width: 62, rotate: 121 },
      { src: _ice27, left: 208, top: 152, width: 60, rotate: 53 },
    ],
    decors: [{ src: _cardDrops, left: 188, top: 22, width: 38, rotate: 15 }] },
  // 1 — Cola Zero  (ice cube 27 for cubes)
  { splash: _splash, splashLeft: -23.86, splashTop: -74.18, splashWidth: 359, splashRotate: -9,
    cubes: [
      { src: _ice27, left: 18, top: 56, width: 62, rotate: 128 },
      { src: _ice27, left: 196, top: 50, width: 48, rotate: -174 },
      { src: _ice27, left: 58, top: 192, width: 62, rotate: 118 },
    ],
    decors: [{ src: _cardDrops, left: 175, top: 20, width: 36, rotate: -12 }] },
  // 2 — Cola Orange
  { splash: _orangeSplash, splashLeft: -30, splashTop: -60, splashWidth: 340, splashRotate: -15,
    cubes: [
      { src: _img17ice, left: 10, top: 78, width: 70, rotate: 57 },
      { src: _img17ice, left: 195, top: 148, width: 62, rotate: 80 },
    ],
    decors: [
      { src: _img29orange, left: 25, top: 140, width: 110, rotate: 155 },
      { src: _cardDrops, left: 230, top: 82, width: 40, rotate: -83 },
      { src: _img30orangeSlice, left: 196, top: 60, width: 68, rotate: -83 },
    ] },
  // 3 — Мохито
  { splash: _mintSplashAlpha, splashLeft: -12, splashTop: -70, splashWidth: 280, splashRotate: -5,
    cubes: [
      { src: _img17ice, left: 0, top: 78, width: 78, rotate: 25 },
      { src: _img27ice, left: 22, top: 178, width: 38, rotate: 70 },
      { src: _img17ice, left: 192, top: 138, width: 72, rotate: -38 },
    ],
    decors: [
      { src: _cardMint, left: -5, top: 18, width: 88, rotate: -12 },
      { src: _cardMint, left: 197, top: 20, width: 84, rotate: 165 },
    ] },
  // 4 — Чизкейк
  { splash: _img31ckLg, splashLeft: -55, splashTop: -100, splashWidth: 370, splashRotate: -20,
    cubes: [],
    decors: [
      { src: _img12, left: 5, top: 38, width: 82, rotate: -11 },
      { src: _cream36, left: -5, top: 155, width: 90, rotate: -12 },
      { src: _img33, left: 192, top: 110, width: 80, rotate: 19 },
      { src: _cream35, left: 195, top: 62, width: 75, rotate: -10 },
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

// ── Success popup ─────────────────────────────────────────────────────────────
function SuccessPopup({ onClose }: { onClose: () => void }) {
  return createPortal(
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }} onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 9999,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}>
      <motion.div
        initial={{ scale: 0.82, opacity: 0, y: 24 }} animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 12 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        onClick={e => e.stopPropagation()}
        style={{ background: CORAL, borderRadius: 28, padding: "44px 48px 40px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 20,
          boxShadow: "0 24px 64px rgba(255,96,79,0.35)", minWidth: 340 }}>
        <motion.div
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 340, damping: 18, delay: 0.12 }}
          style={{ width: 72, height: 72, borderRadius: "50%", background: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: CORAL, fontSize: 36, lineHeight: 1 }}>✓</span>
        </motion.div>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontFamily: F, fontSize: 36, color: "#fff", textTransform: "uppercase",
            letterSpacing: "-0.36px", margin: "0 0 10px", lineHeight: 1 }}>Отправлено!</p>
          <p style={{ fontFamily: F, fontSize: 18, color: "rgba(255,255,255,0.82)",
            letterSpacing: "-0.18px", margin: 0, lineHeight: 1.55 }}>
            Мы свяжемся с вами<br />в ближайшее время
          </p>
        </div>
        <button onClick={onClose}
          style={{ marginTop: 6, background: "#fff", border: "none", borderRadius: 40,
            padding: "14px 44px", cursor: "pointer",
            fontFamily: F, fontSize: 22, color: CORAL, letterSpacing: "-0.22px" }}>
          закрыть
        </button>
      </motion.div>
    </motion.div>,
    document.body
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function FrameTablet() {
  const navigate = useNavigate();
  const location = useLocation();
  const [buyTapped, setBuyTapped] = useState(false);
  const [formHovered, setFormHovered] = useState(false);
  const [formValues, setFormValues] = useState<Record<FormKey, string>>({ name: "", email: "", phone: "", company: "" });
  const [formFocus, setFormFocus] = useState<FormKey | null>(null);
  const [formAttempted, setFormAttempted] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [reviewPositions, setReviewPositions] = useState<("front"|"middle"|"back")[]>(["front","middle","back"]);

  useEffect(() => {
    const state = location.state as { scrollToNews?: boolean } | null;
    if (state?.scrollToNews) {
      requestAnimationFrame(() => {
        const scale = window.innerWidth / W;
        window.scrollTo({ top: CORAL2_TOP * scale });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const grad = "linear-gradient(to bottom,#fff 0%,#FFCFCF 100%)";

  const handleSubmit = () => {
    setFormAttempted(true);
    const hasErrors = (["name","email","phone"] as const).some(k => !!getFieldError(k, formValues[k]));
    if (hasErrors) setShakeKey(k => k + 1);
    else { setFormSuccess(true); setFormValues({ name:"",email:"",phone:"",company:"" }); setFormAttempted(false); }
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

  const SLOT = 360;
  const spring = { type: "spring", mass: 1, stiffness: 600, damping: 15 } as const;

  return (
    <div style={{ position: "relative", width: W, height: TABLET_CANVAS_HEIGHT, background: CORAL, overflow: "hidden" }}>

      {/* ══════════════════════════════════════════════════════════════════════
          HERO — desktop-style composition
      ══════════════════════════════════════════════════════════════════════ */}

      {/* Background image */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: 640, overflow: "hidden", pointerEvents: "none" }}>
        <img alt="" src={_img4bg} style={{ position: "absolute", inset: 0, width: "100%", height: "110%", top: "-5%", objectFit: "cover", maxWidth: "none" }} />
      </div>

      {/* Logo — centered at top */}
      <div
        style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 0,
          width: 84, height: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        <div style={{ transform: "rotate(90deg)" }}>
          <img alt="Storm" src={_imgLogo} style={{ height: 84, width: 44, display: "block" }} />
        </div>
      </div>

      {/* Nav links — horizontal, like desktop */}
      <p style={{ position: "absolute", left: 60, top: 24, fontFamily: F, fontSize: 20, color: "#fff",
        letterSpacing: "-0.2px", margin: 0, cursor: "pointer", opacity: 0.9 }}
        onClick={() => scrollToSection(WHITE_TOP)}>о нас</p>
      <p style={{ position: "absolute", left: 190, top: 24, fontFamily: F, fontSize: 20, color: "#fff",
        letterSpacing: "-0.2px", margin: 0, cursor: "pointer", opacity: 0.9 }}
        onClick={() => scrollToSection(WHITE_TOP + 900)}>продукция</p>
      <p style={{ position: "absolute", right: 210, top: 24, fontFamily: F, fontSize: 20, color: "#fff",
        letterSpacing: "-0.2px", margin: 0, cursor: "pointer", opacity: 0.9 }}
        onClick={() => scrollToSection(CORAL2_TOP)}>отзывы</p>
      <p style={{ position: "absolute", right: 48, top: 24, fontFamily: F, fontSize: 20, color: "#fff",
        letterSpacing: "-0.2px", margin: 0, cursor: "pointer", opacity: 0.9 }}
        onClick={() => scrollToSection(FORM_TOP)}>сотрудничать</p>

      {/* Headline — centered, 2 lines like desktop */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.2, 0, 0.2, 1] }}
        style={{ position: "absolute", left: 0, top: 124, width: W,
          fontFamily: F, fontSize: 74, color: "#fff",
          letterSpacing: "-0.74px", textTransform: "uppercase", lineHeight: "64px",
          textAlign: "center" }}>
        <p style={{ margin: 0 }}>Сильный вкус</p>
        <p style={{ margin: 0 }}>Холодный характер</p>
      </motion.div>

      {/* Bottle — centered, floating behind headline visually */}
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 28,
          width: 340, height: 530, display: "flex", alignItems: "flex-start", justifyContent: "center",
          pointerEvents: "none" }}>
        <div style={{ transform: "rotate(12.82deg)" }}>
          <div style={{ width: 320, height: 500, position: "relative", overflow: "hidden" }}>
            <img alt="" src={_bottle}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", maxWidth: "none" }} />
          </div>
        </div>
      </motion.div>

      {/* Bubble 100% */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.18 }}
        style={{ position: "absolute", left: 91, top: 289 }}>
        <div style={{ position: "relative", width: 80, height: 80 }}>
          <img alt="" src={_el1} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <p style={{ position: "absolute", left: "50%", top: 12, transform: "translateX(-50%)",
            fontFamily: F, fontSize: 28, color: CORAL, letterSpacing: "-0.28px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>100%</p>
          <p style={{ position: "absolute", left: "50%", top: 46, transform: "translateX(-50%)",
            fontFamily: FC, fontSize: 11, color: CORAL, letterSpacing: "-0.11px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>насыщенный вкус</p>
        </div>
      </motion.div>

      {/* Bubble SUPER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.3 }}
        style={{ position: "absolute", left: 160, top: 344 }}>
        <div style={{ position: "relative", width: 82, height: 72 }}>
          <img alt="" src={_el2} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <p style={{ position: "absolute", left: "50%", top: 12, transform: "translateX(-50%)",
            fontFamily: F, fontSize: 25, color: CORAL, letterSpacing: "-0.25px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>SUPER</p>
          <p style={{ position: "absolute", left: "50%", top: 42, transform: "translateX(-50%)",
            fontFamily: FC, fontSize: 11, color: CORAL, letterSpacing: "-0.11px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>газирование</p>
        </div>
      </motion.div>

      {/* Bubble яркие */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.42 }}
        style={{ position: "absolute", left: 239, top: 331 }}>
        <div style={{ position: "relative", width: 95, height: 96 }}>
          <img alt="" src={_el3} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <p style={{ position: "absolute", left: "50%", top: 28, transform: "translateX(-50%)",
            fontFamily: F, fontSize: 25, color: CORAL, letterSpacing: "-0.75px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>яркие</p>
          <p style={{ position: "absolute", left: "50%", top: 55, transform: "translateX(-50%)",
            fontFamily: FC, fontSize: 11, color: CORAL, letterSpacing: "-0.11px", whiteSpace: "nowrap", margin: 0, textAlign: "center" }}>вкусы</p>
        </div>
      </motion.div>

      {/* Buy button — centered near bottom of hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.38 }}
        style={{ position: "absolute", left: 279, top: 506, height: 54, width: 210 }}>
        <motion.div
          onPointerDown={() => setBuyTapped(true)}
          onPointerUp={() => setBuyTapped(false)}
          onPointerLeave={() => setBuyTapped(false)}
          onPointerCancel={() => setBuyTapped(false)}
          animate={{ scale: buyTapped ? 0.93 : 1 }}
          transition={{ type: "spring", stiffness: 600, damping: 20 }}
          onClick={() => scrollToSection(FORM_TOP)}
          style={{ width: "100%", height: "100%", cursor: "pointer", position: "relative" }}>
          <motion.div
            animate={{ x: buyTapped ? 0 : 0 }}
            transition={spring}
            style={{
              position: "absolute", top: 0, right: 0, bottom: 0, left: 60,
              background: buyTapped ? grad : "#fff",
              borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s",
            }}>
            <span style={{ color: CORAL, fontFamily: F, fontSize: 24, letterSpacing: "-0.24px" }}>купить</span>
          </motion.div>
          <div style={{
            position: "absolute", top: 0, left: 0, width: 54, height: 54,
            background: buyTapped ? grad : "#fff",
            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.15s",
          }}>
            <img alt="" src={_logoMark} style={{ width: 26, height: 30, transform: "rotate(-135deg)" }} />
          </div>
        </motion.div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════════════════
          WHITE SECTION  top: 590
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{
        position: "absolute", background: "#fff",
        left: 0, borderRadius: "36px 36px 0 0",
        top: WHITE_TOP, width: W, height: CORAL2_TOP - WHITE_TOP, overflow: "hidden",
      }}>

        {/* ── О НАС: TWO-COLUMN ─────────────────────────────────────────── */}

        {/* Left: stacked angled photos */}
        <motion.div
          initial={{ opacity: 0, x: -56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 32, top: 80 }}>
          <div style={{ transform: "rotate(-4.53deg)", width: 300, height: 212, overflow: "hidden", position: "relative" }}>
            <img alt="" src={_rect1} loading="lazy"
              style={{ position: "absolute", height: "104.37%", left: "-2.45%", top: "-4.37%", width: "104.9%", maxWidth: "none" }} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 148, top: 250 }}>
          <div style={{ transform: "rotate(9.89deg)", width: 185, height: 252, overflow: "hidden", position: "relative" }}>
            <img alt="" src={_img7} loading="lazy"
              style={{ position: "absolute", height: "100%", left: "-61.42%", top: "1.12%", width: "205.28%", maxWidth: "none" }} />
          </div>
        </motion.div>

        {/* Right: title + body text */}
        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 380, top: 60, width: 356 }}>
          {/* Title: no leading space before second line */}
          <p style={{ fontFamily: F, fontSize: 46, color: CORAL, textAlign: "left",
            letterSpacing: "-0.46px", textTransform: "uppercase", lineHeight: "48px", margin: "0 0 24px" }}>
            Почувствуй вкус.<br />
            Почувствуй силу.<br />
            <span style={{ color: "#e42d1a" }}>Storm.</span>
          </p>
          <p style={{ fontSize: 22, fontFamily: F, letterSpacing: "-0.32px", lineHeight: 1.1, margin: "0 0 20px", color: CORAL }}>
            Мы делаем газировку, которая ощущается иначе. Яркий вкус, сильная газация и характер, который чувствуется с первого глотка.
          </p>
          <p style={{ fontSize: 14, fontFamily: F, letterSpacing: "-0.14px", lineHeight: 1.4, margin: 0, color: CORAL, opacity: 0.75 }}>
            Холодная, насыщенная, живая.<br />Такой должна быть настоящая газировка.
          </p>
        </motion.div>

        {/* ── ПОЧЕМУ ВЫБИРАЮТ — title ───────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 0,
            top: 570, fontFamily: F, fontSize: 42, color: CORAL, textAlign: "center",
            letterSpacing: "-0.42px", textTransform: "uppercase", lineHeight: "46px", margin: 0,
            width: W }}>
          почему выбирают именно <span style={{ color: "#e42d1a" }}>Storm</span>
        </motion.p>

        {/* ── ADVANTAGE CARDS — 3 in a row ─────────────────────────────── */}
        <TabletAdvCard
          rotate={-3.37} left={36}  cardTop={720} iconLeft={100} iconTop={652} iconSize={96}
          iconSrc={_i8v}  title="Насыщенный вкус"     sub="глубокий, живой, только с натуральными ингредиентами" delay={0} />
        <TabletAdvCard
          rotate={0}      left={274} cardTop={720} iconLeft={338} iconTop={652} iconSize={100} iconH={96}
          iconSrc={_i9v}  title="Сильная газация"     sub="плотные пузырьки, которые ощущаются" delay={0.12} />
        <TabletAdvCard
          rotate={2.5}    left={512} cardTop={720} iconLeft={576} iconTop={656} iconSize={94}
          iconSrc={_i10v} title="Своя палитра вкусов" sub="от классики до ярких сочетаний" fs={19.848} delay={0.24} />

        {/* ── ВЫБЕРИ СВОЙ STORM — title ─────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 0,
            top: 900, fontFamily: F, fontSize: 42, color: CORAL, textAlign: "center",
            letterSpacing: "-0.42px", textTransform: "uppercase", whiteSpace: "nowrap", margin: 0, lineHeight: "46px", width: W }}>
          выбери свой <span style={{ color: "#e42d1a" }}>Storm</span>
        </motion.p>

        {/* ── PRODUCT CAROUSEL: 2 cards visible ────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 56 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 24, top: 1010, width: W - 48 }}>
          <div style={{ width: W - 48, clipPath: "inset(-150px 0 0 0)" as any }}>
            <motion.div
              drag="x"
              dragConstraints={{ left: -(PRODUCTS.length - 1) * SLOT, right: 0 }}
              dragElastic={0.06}
              animate={{ x: -cardIdx * SLOT }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) nextCard();
                else if (info.offset.x > 60) prevCard();
              }}
              style={{ display: "flex", cursor: "grab", width: PRODUCTS.length * SLOT }}
            >
              {PRODUCTS.map((p, i) => (
                <div key={i} style={{ flexShrink: 0, width: SLOT }}>
                  <ProductCard product={p} visual={CARD_VISUALS[i]} />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Dots */}
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 1430 }}>
          <ProductDots total={PRODUCTS.length} current={cardIdx} />
        </div>

      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          CORAL SECTION 2  top: 2100
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{
        position: "absolute", background: CORAL,
        left: "50%", transform: "translateX(-50%)",
        overflow: "hidden", borderRadius: 36, top: CORAL2_TOP, width: W, height: FORM_TOP - CORAL2_TOP,
      }}>

        {/* Попробуй сам — title */}
        <motion.p
          initial={{ opacity: 0, x: "-50%", y: 40 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 48, fontFamily: F, fontSize: 44, color: "#fff", textAlign: "center",
            letterSpacing: "-0.44px", textTransform: "uppercase", lineHeight: "48px", whiteSpace: "nowrap", margin: 0 }}>
          попробуй сам
        </motion.p>

        {/* Review cards — centered fan */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: 187, top: 130, width: 400, height: 310, overflow: "visible" }}>
          {reviews.map((r, i) => (
            <TabletReviewCard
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
        <div style={{ position: "absolute", top: 458, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <motion.div
            animate={{ x: [-18, 18, -18] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: 0.4 }}
              style={{ color: "rgba(255,255,255,0.75)", fontSize: 24, lineHeight: 1 }}>←</motion.span>
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: 0.4 }}
              style={{ color: "rgba(255,255,255,0.75)", fontSize: 24, lineHeight: 1 }}>→</motion.span>
          </motion.div>
          <p style={{ fontFamily: F, fontSize: 15, color: "rgba(255,255,255,0.6)", letterSpacing: "-0.15px", margin: 0 }}>
            потяни карточку
          </p>
        </div>

        {/* Будьте в курсе — title */}
        <motion.p
          initial={{ opacity: 0, x: "-50%", y: 40 }}
          whileInView={{ opacity: 1, x: "-50%", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0.2, 1] }}
          style={{ position: "absolute", left: "50%",
            top: 524, fontFamily: F, fontSize: 44, color: "#fff", textAlign: "center",
            letterSpacing: "-0.44px", textTransform: "uppercase", lineHeight: "48px", whiteSpace: "nowrap", margin: 0 }}>
          будьте в курсе
        </motion.p>

        {/* News cards */}
        <div
          className="hide-scrollbar"
          style={{ position: "absolute", left: 0, top: 590, width: W,
            overflowX: "auto", display: "flex", gap: 16, padding: "4px 4px 8px 24px",
            WebkitOverflowScrolling: "touch" as React.CSSProperties["WebkitOverflowScrolling"] }}>
          {articles.map((a, i) => (
            <TabletNewsCard key={i} article={a} fallbackImg={NEWS_IMGS[i % NEWS_IMGS.length]} />
          ))}
        </div>

        {/* Dots decor */}
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 850, width: 86, height: 10 }}>
          <img alt="" src={_dots13} loading="lazy" style={{ width: "100%", height: "100%" }} />
        </div>

      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          FORM + FOOTER  top: 2970
      ══════════════════════════════════════════════════════════════════════ */}
      <div style={{ position: "absolute", left: 0, top: FORM_TOP, width: W, background: CORAL,
        padding: "64px 48px 0", boxSizing: "border-box" as React.CSSProperties["boxSizing"], overflow: "hidden" }}>

        <motion.h2
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.2, 0, 0.2, 1] }}
          style={{ fontFamily: F, fontSize: 52, color: "#fff", letterSpacing: "-0.52px",
            textTransform: "uppercase", lineHeight: 1.0, textAlign: "center", margin: "0 0 36px" }}>
          хотите сотрудничать?
        </motion.h2>

        <AnimatePresence>
          {formSuccess && <SuccessPopup onClose={() => setFormSuccess(false)} />}
        </AnimatePresence>

        {/* 2-column form */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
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
                transition={{ duration: 0.38 }}>
                <div aria-hidden="true" style={{ position: "absolute", inset: 0, border: `2px solid ${bc}`, borderRadius: 70, pointerEvents: "none", transition: "border-color 0.2s" }} />
                <input
                  type={tp} placeholder={ph} value={val}
                  onChange={e => setFormValues(prev => ({ ...prev, [key]: e.target.value }))}
                  onFocus={() => setFormFocus(key)}
                  onBlur={() => setFormFocus(null)}
                  className="placeholder:text-white placeholder:opacity-50"
                  style={{ width: "100%", background: "transparent", border: "none", outline: "none",
                    padding: "18px 28px", borderRadius: 70, color: "#fff", fontSize: 22,
                    fontFamily: F, letterSpacing: "-0.22px", boxSizing: "border-box" as React.CSSProperties["boxSizing"] }}
                />
                {err && (
                  <p style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)",
                    fontFamily: F, fontSize: 13, color: "rgba(255,220,160,1)", margin: 0, pointerEvents: "none" }}>{err}</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Submit */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 48 }}>
          <div
            onMouseEnter={() => setFormHovered(true)}
            onMouseLeave={() => setFormHovered(false)}
            onClick={handleSubmit}
            style={{ position: "relative", width: 300, height: 68, cursor: "pointer" }}>
            <motion.div
              animate={{ x: formHovered ? -8 : 0 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              style={{
                position: "absolute", top: 0, right: 0, bottom: 0, left: 76,
                background: formHovered ? grad : "#fff",
                borderRadius: 49, display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background 0.2s",
              }}>
              <span style={{ color: CORAL, fontFamily: F, fontSize: 24, letterSpacing: "-0.24px" }}>отправить</span>
            </motion.div>
            <div style={{
              position: "absolute", top: 0, left: 0, width: 68, height: 68,
              background: formHovered ? grad : "#fff",
              borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.2s",
            }}>
              <motion.img
                animate={{ rotate: formHovered ? -65 : -135 }}
                transition={{ type: "spring", stiffness: 600, damping: 15 }}
                alt="" src={_arrow} style={{ width: 34, height: 34 }} />
            </div>
          </div>
        </div>

        {/* Logo footer */}
        <div style={{ position: "relative", width: "100%", height: 200, marginBottom: 16, overflow: "visible", cursor: "pointer" }}
          onClick={() => navigate("/")}>
          <div style={{ position: "absolute", left: "50%", top: "50%",
            transform: "translate(-50%, -50%) rotate(90deg)", height: 400 }}>
            <img src={_imgLogoLg} alt="Storm" style={{ height: 400, width: "auto", display: "block" }} />
          </div>
          <motion.img
            src={_starEyes} alt=""
            animate={{ y: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
            style={{ position: "absolute", right: 24, top: -36, width: 110, height: 110 }}
          />
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", padding: "20px 0 40px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <p style={{ fontFamily: F, fontSize: 20, color: "#fff", letterSpacing: "-0.2px", margin: 0 }}>© Storm, 2026</p>
          <div style={{ display: "flex", gap: 32 }}>
            {([["о нас", WHITE_TOP],["продукция", WHITE_TOP+900],["отзывы", CORAL2_TOP]] as const).map(([l, y]) => (
              <button key={l} onClick={() => scrollToSection(y)}
                style={{ background: "none", border: "none", color: "rgba(255,255,255,0.75)",
                  fontFamily: F, fontSize: 18, cursor: "pointer", padding: 0, letterSpacing: "-0.18px" }}>{l}</button>
            ))}
          </div>
          <p style={{ fontFamily: F, fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: "-0.14px", margin: 0 }}>
            политика конфиденциальности
          </p>
          <a href="https://podpisait.ru/" target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", opacity: 0.65 }}>
            <span style={{ fontFamily: F, fontSize: 14, color: "#fff", letterSpacing: "-0.14px" }}>разработано</span>
            <img src={_podpisait} alt="Подписайт" style={{ height: 18, width: "auto" }} />
          </a>
        </div>
      </div>

    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function TabletAdvCard({ rotate, left, cardTop, iconSrc, iconLeft, iconTop, iconSize, iconH, title, sub, fs = 20.642, delay = 0 }: {
  rotate: number; left: number; cardTop: number;
  iconSrc: string; iconLeft: number; iconTop: number; iconSize: number; iconH?: number;
  title: string; sub: string; fs?: number; delay?: number;
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 56 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay, ease: [0.2, 0, 0.2, 1] }}
        style={{ position: "absolute", left, top: cardTop,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `rotate(${rotate}deg)` }}>
          <div style={{ background: CORAL, height: 127, overflow: "hidden", position: "relative", borderRadius: 7.145, width: 220 }}>
            <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 46,
              fontFamily: F, fontSize: fs, color: "#fff",
              textAlign: "center", letterSpacing: "-0.21px", textTransform: "uppercase",
              whiteSpace: "nowrap", lineHeight: "36px", margin: 0 }}>{title}</p>
            <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 79, width: 174,
              fontFamily: F, fontSize: 11.512,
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
          width: iconSize, height: iconH ?? iconSize,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `rotate(${rotate}deg)`, width: iconSize * 0.95, height: (iconH ?? iconSize) * 0.95, position: "relative" }}>
          <img alt="" src={iconSrc} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        </div>
      </motion.div>
    </>
  );
}

// Product card — mobile card at native 360px slot (no rebuild, just reuse)
function ProductCard({ product, visual }: { product: typeof PRODUCTS[0]; visual: CardVisual }) {
  return (
    <div style={{ width: 360, display: "flex", justifyContent: "center",
      padding: "0 39px", boxSizing: "border-box" }}>
      <div style={{ width: 281.414, height: 385.596, position: "relative",
        clipPath: "inset(-150px 0 0 0)" as any }}>

        <div style={{ position: "absolute", inset: 0, background: CORAL, borderRadius: 15.833, zIndex: 1 }} />

        <div style={{ position: "absolute",
          left: visual.splashLeft, top: visual.splashTop,
          width: visual.splashWidth, height: visual.splashWidth,
          transform: `rotate(${visual.splashRotate}deg) scaleY(${visual.splashScaleY ?? 1})`,
          transformOrigin: "center", pointerEvents: "none", zIndex: 2 }}>
          <img alt="" src={visual.splash} loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: (visual.splashBlend ?? "normal") as any }} />
        </div>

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

        {visual.cubes.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: c.left, top: c.top,
            transform: `rotate(${c.rotate}deg)`, transformOrigin: "center", pointerEvents: "none", zIndex: 3 }}>
            <img alt="" src={c.src ?? _ice} loading="lazy" style={{ width: c.width, height: "auto", objectFit: "contain" }} />
          </div>
        ))}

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

        <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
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
            onClick={() => scrollToSection(FORM_TOP)}
            style={{ position: "absolute", left: 82, top: 328.72,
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
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} style={{
          width: i === current ? 24 : 10, height: 10, borderRadius: 5,
          background: i === current ? "#ff604f" : "#FFCFCF",
          transition: "all 0.3s ease",
        }} />
      ))}
    </div>
  );
}

// Review card — fanned draggable stack
function TabletReviewCard({ position, onShuffle, author, text, avatar }: {
  position: "front" | "middle" | "back";
  onShuffle: () => void;
  author: string;
  text: string;
  avatar: string;
}) {
  const isFront = position === "front";
  return (
    <motion.div
      style={{
        position: "absolute", left: 0, top: 0,
        zIndex: position === "front" ? 3 : position === "middle" ? 2 : 1,
      }}
      animate={{
        rotate: position === "front" ? -7 : position === "middle" ? 0 : 7,
        x: position === "front" ? 0 : position === "middle" ? 77 : 154,
      }}
      drag={isFront}
      dragElastic={0.35}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onDragEnd={(_, info) => { if (info.offset.x < -60) onShuffle(); }}
      transition={{ duration: 0.35 }}>
      <div
        className={isFront ? "cursor-grab active:cursor-grabbing" : ""}
        style={{
          width: 240, height: 310,
          background: "rgba(255,255,255,0.14)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.25)",
          borderRadius: 28,
          boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          position: "relative", overflow: "hidden", userSelect: "none",
        }}>
        <img alt={author} src={avatar}
          style={{ position: "absolute", width: 72, height: 72, borderRadius: "50%", objectFit: "cover",
            left: "50%", transform: "translateX(-50%)", top: 24 }} />
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 108,
          fontFamily: F, fontSize: 12, color: "#fff", textAlign: "center",
          textTransform: "uppercase", whiteSpace: "nowrap", margin: 0, letterSpacing: "-0.12px" }}>★★★★★</p>
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 130,
          width: 200, fontFamily: F, fontSize: 13, color: "#fff", textAlign: "center",
          letterSpacing: "-0.13px", lineHeight: 1.4, margin: 0 }}>{text}</p>
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 250,
          width: 200, height: 1, background: "rgba(255,255,255,0.4)" }} />
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 260,
          fontFamily: F, fontSize: 12, color: "#fff", whiteSpace: "nowrap", margin: 0, letterSpacing: "-0.12px" }}>{author}</p>
      </div>
    </motion.div>
  );
}

function TabletNewsCard({ article, fallbackImg }: {
  article: { id: number; title: string; image?: string; paragraphs: string[] };
  fallbackImg: string;
}) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/news/${article.id}`)}
      style={{ flexShrink: 0, width: 260, height: 310, borderRadius: 10, overflow: "hidden",
        position: "relative", cursor: "pointer" }}>
      <img alt="" src={article.image || fallbackImg} loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,0.65) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 18px 18px" }}>
        <p style={{ fontFamily: F, fontSize: 15, color: "#fff", letterSpacing: "-0.15px",
          margin: "0 0 5px", lineHeight: 1.3 }}>{article.title}</p>
        <p style={{ fontFamily: F, fontSize: 12, color: "#fff", letterSpacing: "-0.12px", margin: 0 }}>Подробнее →</p>
      </div>
    </div>
  );
}
