import { motion, AnimatePresence } from "motion/react";
import { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { articles, NEWS_IMAGES } from "../data/newsArticles";
import imgImage4 from "@/assets/4e743d393d90521094900dbd060707ab253a4264.webp";
import imgAvatar1 from "../assets/Ellipse 5.webp";
import imgAvatar2 from "../assets/Ellipse 5-1.webp";
import imgAvatar3 from "../assets/Ellipse 5-2.webp";
import imgImage2 from "@/assets/aaf827e1eb8d8202758dd2e4f9aee333811df32b.webp";
import imgImage13 from "@/assets/9ec1638bb0c1daeeef7e81fe7e48d50399be3ccb.webp";
import imgImage21 from "@/assets/c48edeff73456f085df6c30a692929e947e015c8.webp";
import img2501 from "@/assets/b35f3e67b7517b1a636625696a260af8b1087689.webp";
import imgImage12 from "@/assets/5a684f872d42940f897a0a70f09ff312eb12e0fc.webp";
import img2502 from "@/assets/93d87ab68170569661e700a8faba023ffab2d4c0.webp";
import img2503 from "@/assets/e40d8c693e0fe9e8d1cd28828d373502c94f913c.webp";
import img250Vk1 from "@/assets/b5789eb12e4af6ac499458318b6965dfcafa69a0.webp";
import imgImage11 from "@/assets/6510c5c2c5be4580ff04eb7aaddddf0f0e8af39b.webp";
import imgImage20 from "@/assets/59ab1240549371cc019eb25101335fe541cd265b.webp";
import imgImage26 from "@/assets/faa8401baf4f0ce03b0203205d92712d8c7d1b1f.webp";
import imgImage29 from "@/assets/e4a0fba195f470eeced2ee24da9c27c78f6e1a47.webp";
import imgImage30 from "@/assets/067c0307b4afb48e9f2bf6e1cf3deca04fc9ed58.webp";
import imgImage31 from "@/assets/8e96d43a3cccf221275599b7b4619849ac5e7233.webp";
import imgImage32 from "@/assets/700b8f609b40a092fa1fc8f7bdd021a164cb2e84.webp";
import imgImage33 from "@/assets/76059291a6aa72998df06f479771b9af56a1d894.webp";
import imgImage34 from "@/assets/03ebb988d0ac59420b965380d996d846e5c14ef2.webp";
import imgImage35 from "@/assets/627aa49caf71f9b447457afc0024bb25044222e3.webp";
import imgReviews from "@/assets/50e750bb58efca686909001e2ee4c1bc49aa65ac.webp";
import imgFrame7 from "@/assets/cabe037b1ece582e4562128b426f1595beef1adf.webp";
import imgRectangle1 from "@/assets/790158e3c10e6ac6b900fa767e4f54c608ad89e4.webp";
import imgImage7 from "@/assets/71d4d24e04bfe033403adcbed1a89a4ab5264566.webp";
import _deskLogo      from "@/assets/mob_elements_v2.svg";
import _deskLogoLarge from "@/assets/mob_logo_large_v2.svg";
import _deskEllipse1  from "@/assets/mob_ellipse1_v2.svg";
import _deskEllipse2  from "@/assets/mob_ellipse2_v2.svg";
import _deskEllipse3  from "@/assets/mob_ellipse3_v2.svg";
import _deskArrow     from "@/assets/mob_img24v_v2.svg";
import _deskIcon8     from "@/assets/mob_img8v_v2.svg";
import _deskIcon9     from "@/assets/mob_img9v_v2.svg";
import _deskIcon10    from "@/assets/mob_img10v_v2.svg";
import _deskCurve1    from "@/assets/mob_vec51_v2.svg";
import _deskCurve2    from "@/assets/mob_group4_v2.svg";
import _deskDecorForm from "@/assets/mob_decor_form.webp";
import _podpisait     from "@/assets/podpisait.svg";

/* UI assets — local files (previously broken figma.com/api/mcp/asset URLs) */
const imgLogo      = _deskLogo;
const imgLogoLarge = _deskLogoLarge;
const imgEllipse1  = _deskEllipse1;
const imgEllipse2  = _deskEllipse2;
const imgEllipse3  = _deskEllipse3;
const imgBuyArrow  = _deskArrow;
const imgSendArrow = _deskArrow;
const imgCardBtn   = "";
const imgIcon8     = _deskIcon8;
const imgIcon9     = _deskIcon9;
const imgIcon10    = _deskIcon10;
const imgCurve1    = _deskCurve1;
const imgCurve2    = _deskCurve2;
const imgDecorForm = _deskDecorForm;
const imgNews1     = NEWS_IMAGES.img1;
const imgNews2     = NEWS_IMAGES.img2;
const imgNews3     = NEWS_IMAGES.img3;
const imgNews4     = NEWS_IMAGES.img4;

function scrollTo(designTop: number) {
  const scale = window.innerWidth / 1440;
  window.scrollTo({ top: designTop * scale, behavior: "smooth" });
}

/* ─── Buy button (hero) ─── */
function BuyButtonHero() {
  const [hovered, setHovered] = useState(false);
  const grad = "linear-gradient(to bottom, #FFFFFF 0%, #FFCFCF 100%)";
  const spring = { type: "spring", mass: 1, stiffness: 600, damping: 15 } as const;
  return (
    <div
      style={{ position: "absolute", left: "919px", top: "162px", width: "266.827px", height: "67.689px", cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{ x: hovered ? -9 : 0 }}
        transition={spring}
        style={{
          position: "absolute", top: 0, right: 0, bottom: 0, left: "76px",
          background: hovered ? grad : "white",
          borderRadius: "39px",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.2s ease",
        }}
      >
        <span style={{ color: "#ff604f", fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: "28px", letterSpacing: "-0.3px" }}>купить</span>
      </motion.div>
      <div style={{
        position: "absolute", top: 0, left: 0, width: "67.689px", height: "67.689px",
        background: hovered ? grad : "white",
        borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "background 0.2s ease",
      }}>
        <motion.img
          animate={{ rotate: hovered ? -65 : -135 }}
          transition={spring}
          alt="" src={imgBuyArrow}
          style={{ width: "36px", height: "36px" }}
        />
      </div>
    </div>
  );
}

/* ─── HERO ─── */
function Hero() {
  return (
    <div className="absolute bg-[#ff604f] h-[1007px] left-0 top-0 w-[1440px]">
      <div className="absolute left-0 top-[137px] w-[1440px] h-[860px] overflow-hidden pointer-events-none">
        <img alt="" className="absolute inset-0 w-full h-full object-cover" src={imgImage4} />
      </div>
      {/* Logo */}
      <div className="-translate-x-1/2 absolute flex h-[78px] items-center justify-center left-[calc(50%-0.5px)] top-0 w-[153px]">
        <div className="flex-none rotate-90">
          <img alt="" style={{ height: 153, width: 78 }} src={imgLogo} />
        </div>
      </div>
      {/* Headline */}
      <div className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[0] left-[calc(50%+0.5px)] not-italic text-[138px] text-center text-white top-[233px] tracking-[-1.38px] uppercase whitespace-nowrap">
        <p className="leading-[120px] mb-0">Сильный вкус</p>
        <p className="leading-[120px]">Холодный характер</p>
      </div>
      {/* Small ice images */}
      <div className="absolute h-[81px] left-[197px] top-[285px] w-[156px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[1364.61%] left-[-705.07%] max-w-none top-[-260.83%] w-[1062.82%]" src={imgImage4} />
        </div>
      </div>
      <div className="absolute flex h-[117.374px] items-center justify-center left-[94.59px] top-[372.98px] w-[117.813px]">
        <div className="flex-none rotate-[-33.71deg]">
          <div className="h-[84px] relative w-[85.586px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[1581.77%] left-[-2016.28%] max-w-none top-[-222.44%] w-[2328.67%]" src={imgImage4} />
            </div>
          </div>
        </div>
      </div>
      {/* Nav links */}
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-431.5px)] not-italic text-[28px] text-center text-white top-[44px] tracking-[-0.28px] whitespace-nowrap hover:opacity-70 transition-opacity duration-200 cursor-pointer" onClick={() => scrollTo(997)}>о нас</p>
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%+219.5px)] not-italic text-[28px] text-center text-white top-[44px] tracking-[-0.28px] whitespace-nowrap hover:opacity-70 transition-opacity duration-200 cursor-pointer" onClick={() => scrollTo(6486)}>отзывы</p>
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-238.5px)] not-italic text-[28px] text-center text-white top-[44px] tracking-[-0.28px] whitespace-nowrap hover:opacity-70 transition-opacity duration-200 cursor-pointer" onClick={() => scrollTo(3758)}>продукция</p>
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%+446.5px)] not-italic text-[28px] text-center text-white top-[44px] tracking-[-0.28px] whitespace-nowrap hover:opacity-70 transition-opacity duration-200 cursor-pointer" onClick={() => scrollTo(7488)}>сотрудничать</p>
      {/* Main bottle */}
      <motion.div
        className="-translate-x-1/2 absolute flex h-[948.055px] items-center justify-center left-[calc(50%+0.41px)] top-[59px] w-[803.929px] pointer-events-none"
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex-none rotate-[12.82deg]">
          <div className="h-[827.551px] relative w-[636.22px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
          </div>
        </div>
      </motion.div>
      {/* Stat bubble 100% */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.18 }}
        style={{ position: "absolute", left: 170, top: 541, width: 148, height: 148 }}
      >
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 28, fontFamily: "'Coolvetica:Regular',sans-serif", fontSize: 54, color: "#ff604f", letterSpacing: "-0.54px", whiteSpace: "nowrap", textAlign: "center", margin: 0 }}>100%</p>
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 94, width: 120, fontFamily: "'Coolvetica:Condensed_Regular',sans-serif", fontSize: 21, color: "#ff604f", letterSpacing: "-0.21px", textAlign: "center", lineHeight: 1.05, margin: 0 }}>насыщенный вкус</p>
      </motion.div>
      {/* Stat bubble SUPER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.3 }}
        style={{ position: "absolute", left: 299.5, top: 646.5, width: 152.5, height: 134.5 }}
      >
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 27.5, fontFamily: "'Coolvetica:Regular',sans-serif", fontSize: 46, color: "#ff604f", letterSpacing: "-0.46px", whiteSpace: "nowrap", textAlign: "center", margin: 0 }}>SUPER</p>
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 76.5, fontFamily: "'Coolvetica:Condensed_Regular',sans-serif", fontSize: 21, color: "#ff604f", letterSpacing: "-0.21px", whiteSpace: "nowrap", textAlign: "center", margin: 0 }}>газирование</p>
      </motion.div>
      {/* Ice/bg pieces */}
      <div className="absolute h-[94px] left-[318px] top-[366px] w-[98px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[1175.89%] left-[-58.16%] max-w-none top-[-110.82%] w-[1691.84%]" src={imgImage4} />
        </div>
      </div>
      <div className="absolute h-[94px] left-[1120px] top-[250px] w-[98px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[1175.89%] left-[-455.79%] max-w-none top-[-276.07%] w-[1691.84%]" src={imgImage4} />
        </div>
      </div>
      <div className="absolute h-[94px] left-[1318px] top-[379px] w-[98px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[1175.89%] left-[-455.79%] max-w-none top-[-276.07%] w-[1691.84%]" src={imgImage4} />
        </div>
      </div>
      {/* Buy button */}
      <BuyButtonHero />
      {/* Яркие bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.42 }}
        style={{ position: "absolute", left: 448, top: 621, width: 176, height: 178 }}
      >
        <div className="absolute inset-0 flex items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(67.4671cqw,-31.2024cqh)] rotate-[-115.06deg] w-[hypot(-32.5329cqw,-68.7976cqh)]">
            <div className="relative size-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
            </div>
          </div>
        </div>
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 53, fontFamily: "'Coolvetica:Regular',sans-serif", fontSize: 46, color: "#ff604f", letterSpacing: "-1.38px", whiteSpace: "nowrap", textAlign: "center", margin: 0 }}>яркие</p>
        <p style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: 102, fontFamily: "'Coolvetica:Condensed_Regular',sans-serif", fontSize: 21, color: "#ff604f", letterSpacing: "-0.21px", whiteSpace: "nowrap", textAlign: "center", margin: 0 }}>вкусы</p>
      </motion.div>
    </div>
  );
}

/* ─── ABOUT SECTION ─── */
function AboutSection() {
  return (
    <motion.div className="absolute bg-white h-[946px] left-0 rounded-tl-[30px] rounded-tr-[30px] top-[997px] w-[1440px]"
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }}>
      <motion.p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] h-[271px] leading-[0] left-1/2 not-italic text-[#ff604f] text-[90px] text-center top-[110px] tracking-[-0.9px] uppercase w-[786px] whitespace-pre-wrap"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1 }}>
        <span className="leading-[91px]">
          Почувствуй вкус.
          <br aria-hidden="true" />
          {` Почувствуй силу.`}
          <br aria-hidden="true" />
        </span>
        <span className="leading-[91px] text-[#e42d1a]">Storm.</span>
      </motion.p>
      <div className="absolute font-['Coolvetica:Regular',sans-serif] h-[245px] leading-[0] left-[calc(50%+129px)] not-italic text-[#ff604f] text-[0px] top-[461px] tracking-[-0.32px] w-[511px] whitespace-pre-wrap">
        <p className="leading-[normal] mb-0 text-[32px]">Мы делаем газировку, которая ощущается иначе. Яркий вкус, сильная газация и характер, который чувствуется с первого глотка.</p>
        <p>
          <span className="leading-[normal] text-[32px]"><br aria-hidden="true" /></span>
          <span className="leading-[normal] text-[24px]">Холодная, насыщенная, живая.<br aria-hidden="true" />Такой должна быть настоящая газировка.</span>
        </p>
      </div>
      <div className="absolute flex h-[395.808px] items-center justify-center left-[49.23px] top-[377.46px] w-[555.954px]">
        <div className="flex-none rotate-[-4.53deg]">
          <div className="h-[355.068px] relative w-[529.549px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[104.37%] left-[-2.45%] max-w-none top-[-4.37%] w-[104.9%]" src={imgRectangle1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[425.405px] items-center justify-center left-[438px] top-[461px] w-[341.904px]">
        <div className="flex-none rotate-[9.89deg]">
          <div className="h-[382.944px] relative w-[280.276px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-full left-[-61.42%] max-w-none top-[1.12%] w-[205.28%]" src={imgImage7} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── ADVANTAGES ─── */
function Advantages() {
  return (
    <div className="absolute bg-white h-[1815px] left-0 top-[1943px] w-[1440px]">
      <motion.p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[0] left-[calc(50%-6.5px)] not-italic text-[#ff604f] text-[90px] text-center top-[54px] tracking-[-0.9px] uppercase w-[799px]"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1 }}>
        <span className="leading-[91px]">{`почему выбирают именно `}</span>
        <span className="leading-[91px] text-[#e42d1a]">Storm</span>
      </motion.p>
      {/* Card 1 — Насыщенный вкус */}
      <motion.div className="absolute flex h-[351.985px] items-center justify-center left-[728px] top-[366px] w-[571.833px]"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, ease: "easeOut" }}>
        <div className="flex-none rotate-[-3.37deg]">
          <div className="bg-[#ff604f] font-['Coolvetica:Regular',sans-serif] h-[320.011px] not-italic overflow-clip relative rounded-[18px] text-center text-white w-[554px] hover:scale-[1.03] transition-transform duration-300 cursor-pointer">
            <p className="-translate-x-1/2 absolute leading-[91px] left-[calc(50%+0.8px)] text-[52px] top-[115.52px] tracking-[-0.52px] uppercase whitespace-nowrap">Насыщенный вкус</p>
            <p className="-translate-x-1/2 absolute leading-[normal] left-[calc(50%-15.55px)] opacity-75 text-[29px] top-[197.96px] tracking-[-0.29px] w-[437.996px]">глубокий, живой, только с натуральными ингредиентами</p>
          </div>
        </div>
      </motion.div>
      <motion.div className="absolute flex items-center justify-center left-[889.5px] size-[237.999px] top-[260.5px]"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, ease: "easeOut" }}>
        <div className="flex-none rotate-[-3.37deg]">
          <img alt="" className="size-[225.153px]" src={imgIcon8} />
        </div>
      </motion.div>
      {/* Card 2 — Сильная газация */}
      <motion.div className="absolute flex h-[398.162px] items-center justify-center left-[133.5px] top-[844.87px] w-[595.112px]"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.07, ease: "easeOut" }}>
        <div className="flex-none rotate-[8.47deg]">
          <div className="bg-[#ff604f] font-['Coolvetica:Regular',sans-serif] h-[320.011px] not-italic overflow-clip relative rounded-[18px] text-center text-white w-[554px] hover:scale-[1.03] transition-transform duration-300 cursor-pointer">
            <p className="-translate-x-1/2 absolute leading-[91px] left-[calc(50%+0.3px)] text-[52px] top-[115.52px] tracking-[-0.52px] uppercase whitespace-nowrap">Сильная газация</p>
            <p className="-translate-x-1/2 absolute leading-[normal] left-[calc(50%-15.55px)] opacity-75 text-[29px] top-[197.96px] tracking-[-0.29px] w-[437.996px]">плотные пузырьки, которые ощущаются</p>
          </div>
        </div>
      </motion.div>
      <motion.div className="absolute flex h-[243.48px] items-center justify-center left-[326.46px] top-[775.32px] w-[255.299px]"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.07, ease: "easeOut" }}>
        <div className="flex-none rotate-[8.47deg]">
          <img alt="" className="h-[212.424px] w-[226.466px]" src={imgIcon9} />
        </div>
      </motion.div>
      {/* Card 3 — Своя палитра вкусов */}
      <div className="absolute left-[786.12px] top-[1295.56px]" style={{ width: 0, height: 0 }}>
        <motion.div className="absolute flex h-[336.935px] items-center justify-center left-[0px] top-[116px] w-[563.6px]"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}>
          <div className="flex-none rotate-[1.77deg]">
            <div className="bg-[#ff604f] font-['Coolvetica:Regular',sans-serif] h-[320.011px] not-italic overflow-clip relative rounded-[18px] text-center text-white w-[554px] hover:scale-[1.03] transition-transform duration-300 cursor-pointer">
              <p className="-translate-x-1/2 absolute leading-[91px] left-[calc(50%+0.3px)] text-[50px] top-[115.51px] tracking-[-0.5px] uppercase whitespace-nowrap">Своя палитра вкусов</p>
              <p className="-translate-x-1/2 absolute leading-[normal] left-[calc(50%-15.55px)] opacity-75 text-[29px] top-[197.96px] tracking-[-0.29px] w-[437.996px]">от классики до ярких сочетаний</p>
            </div>
          </div>
        </motion.div>
        <motion.div className="absolute flex items-center justify-center left-[166px] size-[232.873px] top-[0px]"
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}>
          <div className="flex-none rotate-[1.77deg]">
            <img alt="" className="size-[226px]" src={imgIcon10} />
          </div>
        </motion.div>
      </div>
      {/* Decorative dashed curves */}
      <div className="absolute flex h-[513.713px] items-center justify-center left-[135px] top-[364.08px] w-[661.444px]">
        <div className="flex-none rotate-[-20.24deg]">
          <div className="h-[332.801px] relative w-[582.257px]">
            <div className="absolute inset-[-1.95%_-1.29%_-2.25%_-1.29%]">
              <img alt="" className="block max-w-none size-full" src={imgCurve1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[298.953px] items-center justify-center left-[694px] top-[1136.89px] w-[268.551px]">
        <div className="flex-none rotate-165">
          <div className="h-[253.181px] relative w-[210.185px]">
            <div className="absolute inset-[-2.96%_-3.57%]">
              <img alt="" className="block max-w-none size-full" src={imgCurve2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── PRODUCTS ─── */
function ProductCard({
  className,
  name,
  subtitle,
  volume,
  price,
  bottleImg,
  bottleStyle,
  decorations,
}: {
  className: string;
  name: string;
  subtitle: string;
  volume: string;
  price: string;
  bottleImg: string;
  bottleStyle: { h: string; l: string; t: string; w: string; imgH: string; imgL: string; imgT: string; imgW: string };
  decorations: React.ReactNode;
}) {
  return (
    <div className={className}>
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[160.5px] not-italic text-[42px] text-center text-white top-[345.36px] tracking-[-0.42px] uppercase whitespace-nowrap">{name}</p>
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-10.2px)] not-italic opacity-75 text-[24px] text-center text-white top-[398.14px] tracking-[-0.24px] whitespace-nowrap">{subtitle}</p>
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[349.26px] not-italic opacity-75 text-[24px] text-center text-white top-[329px] tracking-[-0.24px] whitespace-nowrap">{volume}</p>
      <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[57px] not-italic text-[36px] text-center text-white top-[460.6px] tracking-[-0.36px] whitespace-nowrap">{price}</p>
      <div className={`absolute h-[${bottleStyle.h}] left-[${bottleStyle.l}] top-[${bottleStyle.t}] w-[${bottleStyle.w}]`} style={{ height: bottleStyle.h, left: bottleStyle.l, top: bottleStyle.t, width: bottleStyle.w }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className={`absolute max-w-none`} style={{ height: bottleStyle.imgH, left: bottleStyle.imgL, top: bottleStyle.imgT, width: bottleStyle.imgW }} src={bottleImg} />
        </div>
      </div>
      {decorations}
      <div className="-translate-x-1/2 absolute h-[58.78px] left-[calc(50%+0.37px)] top-[482.9px] w-[171.522px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCardBtn} />
      </div>
    </div>
  );
}

function CardButton() {
  const [hovered, setHovered] = useState(false);
  const grad = "linear-gradient(to bottom, #FFFFFF 0%, #FFCFCF 100%)";
  return (
    <div
      style={{ width: "100%", height: "100%", background: hovered ? grad : "white", borderRadius: "30px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s ease" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => scrollTo(7488)}
    >
      <span style={{ color: "#ff604f", fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: "22px", letterSpacing: "-0.3px" }}>купить</span>
    </div>
  );
}

function Products() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const cardSpring = { type: "spring", mass: 1, stiffness: 100, damping: 15 } as const;
  return (
    <div className="absolute bg-white h-[2773px] left-0 top-[3758px] w-[1440px] overflow-hidden">
      <motion.p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[0] left-[calc(50%-26.5px)] not-italic text-[#ff604f] text-[90px] text-center top-[54px] tracking-[-0.9px] uppercase whitespace-nowrap"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1 }}>
        <span className="leading-[91px]">{`выбери свой `}</span>
        <span className="leading-[91px] text-[#e42d1a]">Storm</span>
      </motion.p>

      {/* Background blurred bottles */}
      <div className="absolute flex items-center justify-center left-[954.81px] size-[546.374px] top-[328.81px]">
        <div className="flex-none rotate-[-13.73deg]">
          <div className="blur-[13.35px] relative size-[452px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} />
          </div>
        </div>
      </div>
      <div className="absolute flex h-[278.487px] items-center justify-center left-[80px] top-[246px] w-[285.147px]">
        <div className="flex-none rotate-[15deg]" style={{ filter: "blur(3px)" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "160px", height: "auto", opacity: 0.85 }} />
        </div>
      </div>
      {/* Main product bottles (displayed) */}
      <div className="absolute h-[528px] left-[295px] top-[411px] w-[199px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[122.93%] left-[-75.38%] max-w-none top-[-9.29%] w-[250.75%]" src={img2501} />
        </div>
      </div>
      <div className="absolute flex h-[284.537px] items-center justify-center left-[939px] top-[295px] w-[289.757px]">
        <div className="flex-none rotate-[-15.45deg]">
          <div className="blur-[13.9px] h-[229.655px] relative w-[237.14px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
          </div>
        </div>
      </div>
      <div className="absolute h-[597px] left-[437px] top-[376px] w-[228px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[122.01%] left-[-72.81%] max-w-none top-[-8.74%] w-[245.61%]" src={img2502} />
        </div>
      </div>
      <div className="absolute h-[523px] left-[941px] top-[413px] w-[203px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[124.1%] left-[-69.46%] max-w-none top-[-17.02%] w-[245.81%]" src={img2503} />
        </div>
      </div>
      <div className="absolute h-[588px] left-[781px] top-[381px] w-[222px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[123.88%] left-[-76.13%] max-w-none top-[-16.7%] w-[252.25%]" src={img250Vk1} />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute h-[709px] left-[calc(50%+0.5px)] top-[279px] w-[271px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[123.65%] left-[-74.17%] max-w-none top-[-9.64%] w-[248.71%]" src={imgImage2} />
        </div>
      </div>

      {/* Fruit decorations */}
      <motion.div className="absolute flex h-[465.831px] items-center justify-center left-[1000.43px] top-[722px] w-[470.95px]"
        animate={{ y: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
        <div className="flex-none rotate-[37.9deg]">
          <div className="h-[319.121px] relative w-[348.403px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage11} />
          </div>
        </div>
      </motion.div>
      {/* Right mint leaves */}
      <motion.div className="absolute left-[900px] top-[746px]"
        animate={{ y: [-7, 7, -7] }} transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 0.4 }}>
        <img alt="" src="/images/mint.png" className="pointer-events-none" style={{ width: "200px", height: "auto", transform: "rotate(-20deg)", filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.15))" }} />
      </motion.div>
      {/* Center-bottom ice+mint */}
      <motion.div className="absolute left-[540px] top-[906px]"
        animate={{ y: [-8, 8, -8] }} transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut", delay: 1.0 }}>
        <img alt="" src="/images/mint-ice.png" className="pointer-events-none" style={{ width: "300px", height: "auto", transform: "rotate(12deg)", filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.15))" }} />
      </motion.div>
      {/* Left mint leaves */}
      <motion.div className="absolute left-[40px] top-[446px]"
        animate={{ y: [-9, 9, -9] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.2 }}>
        <img alt="" src="/images/mint.png" className="pointer-events-none" style={{ width: "240px", height: "auto", transform: "rotate(15deg)", filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.15))" }} />
      </motion.div>
      {/* Center water drops */}
      <div className="absolute left-[650px] top-[786px]">
        <img alt="" src="/images/water-drops.png" className="pointer-events-none" style={{ width: "80px", height: "auto", opacity: 0.8 }} />
      </div>
      {/* Top-left ice cube */}
      <motion.div className="absolute left-[30px] top-[276px]"
        animate={{ y: [-6, 6, -6] }} transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 1.4 }}>
        <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "130px", height: "auto", transform: "rotate(-15deg)", filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.12))" }} />
      </motion.div>
      {/* Top-right water drops */}
      <div className="absolute left-[1220px] top-[206px]">
        <img alt="" src="/images/water-drops.png" className="pointer-events-none" style={{ width: "70px", height: "auto", opacity: 0.7, transform: "rotate(20deg)" }} />
      </div>
      <motion.div className="absolute flex items-center justify-center left-[15.41px] size-[414.183px] top-[735.41px]"
        animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.8 }}>
        <div className="flex-none rotate-[-2.54deg]">
          <div className="relative size-[397px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage20} />
          </div>
        </div>
      </motion.div>
      {/* Blurred ice cube left */}
      <div className="absolute left-[220px] top-[336px]" style={{ filter: "blur(4px)" }}>
        <img alt="" src="/images/ice-blur.png" className="pointer-events-none" style={{ width: "110px", height: "auto", transform: "rotate(25deg)", opacity: 0.75 }} />
      </div>


      {/* ─── Product Cards Row 1 ─── */}
      {/* Cola Classic */}
      <div className="absolute left-[80px] top-[1433px]" style={{ zIndex: hoveredCard === 0 ? 10 : 1 }} onMouseEnter={() => setHoveredCard(0)} onMouseLeave={() => setHoveredCard(null)}>
      <motion.div className="bg-[#ff604f] h-[566.462px] cursor-pointer relative rounded-[15.833px] w-[413.412px]" animate={{ scale: hoveredCard === 0 ? 1.04 : 1 }} transition={cardSpring} style={{ overflow: "visible" }}>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[160.5px] not-italic text-[42px] text-center text-white top-[345.36px] tracking-[-0.42px] uppercase whitespace-nowrap">cola classic</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-10.2px)] not-italic opacity-75 text-[24px] text-center text-white top-[398.14px] tracking-[-0.24px] whitespace-nowrap">насыщенный классический вкус</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[349.26px] not-italic opacity-75 text-[24px] text-center text-white top-[329px] tracking-[-0.24px] whitespace-nowrap">250 мл</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[57px] not-italic text-[36px] text-center text-white top-[460.6px] tracking-[-0.36px] whitespace-nowrap">40₽</p>
        {/* Left ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 0 ? "30.82px" : "50px", top: hoveredCard === 0 ? "184.74px" : "155px", rotate: hoveredCard === 0 ? 121 : 113, width: hoveredCard === 0 ? "160px" : "150px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Top-left ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 0 ? "56px" : "140px", top: hoveredCard === 0 ? "23px" : "65px", rotate: 142, width: hoveredCard === 0 ? "130px" : "110px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Splash (imgImage26) */}
        <motion.div className="absolute overflow-visible pointer-events-none" animate={{ left: hoveredCard === 0 ? "-35px" : "176.8px", top: hoveredCard === 0 ? "-109px" : "182.08px", width: hoveredCard === 0 ? "527px" : "103.875px", height: hoveredCard === 0 ? "527px" : "103.711px", rotate: hoveredCard === 0 ? 4.71 : 0 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage26} />
        </motion.div>
        {/* Bottle */}
        <div className="absolute overflow-visible" style={{ left: "148.37px", top: "25.05px", width: "116.68px", height: "305.264px" }}>
          <motion.div animate={{ scale: hoveredCard === 0 ? 1.3 : 1, y: hoveredCard === 0 ? -40 : 0, x: hoveredCard === 0 ? -10 : 0, rotate: hoveredCard === 0 ? -6.18 : 0 }} transition={cardSpring} style={{ position: "absolute", inset: 0, transformOrigin: "center bottom", overflow: "visible" }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[123.65%] left-[-74.17%] max-w-none top-[-9.64%] w-[248.71%]" src={imgImage2} />
            </div>
          </motion.div>
        </div>
        {/* Right ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 0 ? "310px" : "250px", top: hoveredCard === 0 ? "239px" : "225px", rotate: hoveredCard === 0 ? 53 : 67, width: hoveredCard === 0 ? "160px" : "140px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        <div className="-translate-x-1/2 absolute h-[58.78px] left-[calc(50%+0.37px)] top-[482.9px] w-[171.522px]">
          <CardButton />
        </div>
      </motion.div>
      </div>

      {/* Cola Zero */}
      <div className="absolute left-[513px] top-[1433px]" style={{ zIndex: hoveredCard === 1 ? 10 : 1 }} onMouseEnter={() => setHoveredCard(1)} onMouseLeave={() => setHoveredCard(null)}>
      <motion.div className="bg-[#ff604f] h-[566.462px] cursor-pointer relative rounded-[15.833px] w-[413.412px]" animate={{ scale: hoveredCard === 1 ? 1.04 : 1 }} transition={cardSpring} style={{ overflow: "visible" }}>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[133px] not-italic text-[42px] text-center text-white top-[345.36px] tracking-[-0.42px] uppercase whitespace-nowrap">cola zero</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-176.71px)] not-italic opacity-75 text-[24px] text-white top-[398.14px] tracking-[-0.24px] w-[365.92px]">{`Классический вкус колы, только без сахара `}</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[349.26px] not-italic opacity-75 text-[24px] text-center text-white top-[317px] tracking-[-0.24px] whitespace-nowrap">250 мл</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[57px] not-italic text-[36px] text-center text-white top-[460.6px] tracking-[-0.36px] whitespace-nowrap">40₽</p>
        {/* Splash — grows big behind everything on hover */}
        <motion.div className="absolute overflow-visible pointer-events-none" animate={{ left: hoveredCard === 1 ? -46 : 176.8, top: hoveredCard === 1 ? -90 : 182.08, width: hoveredCard === 1 ? "517px" : "103.875px", height: hoveredCard === 1 ? "517px" : "103.711px", rotate: hoveredCard === 1 ? -9 : 0 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage26} />
        </motion.div>
        {/* Left ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 1 ? "30px" : "30px", top: hoveredCard === 1 ? "87px" : "130px", rotate: hoveredCard === 1 ? 128 : 113, width: hoveredCard === 1 ? "160px" : "140px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Top-right ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 1 ? "290px" : "228px", top: hoveredCard === 1 ? "79px" : "62px", rotate: hoveredCard === 1 ? -174 : 142, width: hoveredCard === 1 ? "85px" : "100px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Bottle */}
        <div className="absolute overflow-visible" style={{ left: "148.66px", top: "25.05px", width: "116.68px", height: "305.264px" }}>
          <motion.div animate={{ scale: hoveredCard === 1 ? 1.18 : 1, y: hoveredCard === 1 ? -30 : 0, x: hoveredCard === 1 ? 5 : 0, rotate: hoveredCard === 1 ? 5.1 : 0 }} transition={cardSpring} style={{ position: "absolute", inset: 0, transformOrigin: "center bottom", overflow: "visible" }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[122.93%] left-[-75.38%] max-w-none top-[-9.29%] w-[250.75%]" src={img2501} />
            </div>
          </motion.div>
        </div>
        {/* Bottom ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 1 ? "80px" : "100px", top: hoveredCard === 1 ? "232px" : "238px", rotate: hoveredCard === 1 ? 118 : 126, width: hoveredCard === 1 ? "150px" : "130px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        <div className="-translate-x-1/2 absolute h-[58.78px] left-[calc(50%+0.37px)] top-[482.9px] w-[171.522px]">
          <CardButton />
        </div>
      </motion.div>
      </div>

      {/* Cola Orange */}
      <div className="absolute left-[946px] top-[1433px]" style={{ zIndex: hoveredCard === 2 ? 10 : 1 }} onMouseEnter={() => setHoveredCard(2)} onMouseLeave={() => setHoveredCard(null)}>
      <motion.div className="bg-[#ff604f] h-[566.462px] cursor-pointer relative rounded-[15.833px] w-[413.412px]" animate={{ scale: hoveredCard === 2 ? 1.04 : 1 }} transition={cardSpring} style={{ overflow: "visible" }}>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[161.5px] not-italic text-[42px] text-center text-white top-[345.36px] tracking-[-0.42px] uppercase whitespace-nowrap">cola orange</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-176.71px)] not-italic opacity-75 text-[24px] text-white top-[398.14px] tracking-[-0.24px] w-[365.92px]">Кола и апельсин — яркое сочетание</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[349.26px] not-italic opacity-75 text-[24px] text-center text-white top-[317px] tracking-[-0.24px] whitespace-nowrap">250 мл</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[57px] not-italic text-[36px] text-center text-white top-[460.6px] tracking-[-0.36px] whitespace-nowrap">40₽</p>
        {/* Splash — grows big on hover */}
        <motion.div className="absolute overflow-visible pointer-events-none" animate={{ left: hoveredCard === 2 ? -14 : 176.8, top: hoveredCard === 2 ? -82 : 182.08, width: hoveredCard === 2 ? "479px" : "103.875px", height: hoveredCard === 2 ? "479px" : "103.711px", rotate: hoveredCard === 2 ? 173 : 0, scaleY: hoveredCard === 2 ? -1 : 1 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage26} />
        </motion.div>
        {/* Orange slice */}
        <motion.div className="absolute overflow-visible" animate={{ left: hoveredCard === 2 ? -11 : 34, top: hoveredCard === 2 ? 166 : 204, rotate: hoveredCard === 2 ? 155 : 161, scale: hoveredCard === 2 ? 1.25 : 1 }} transition={cardSpring} style={{ width: "150px", height: "142px", transformOrigin: "center center" }}>
          <div className="h-[108.326px] relative w-[121.498px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage29} />
          </div>
        </motion.div>
        {/* Orange water drops */}
        <motion.div className="absolute overflow-visible" animate={{ left: hoveredCard === 2 ? 278 : 256, top: hoveredCard === 2 ? 96 : 136, rotate: hoveredCard === 2 ? -83 : -93, scale: hoveredCard === 2 ? 1.35 : 1 }} transition={cardSpring} style={{ width: "64px", height: "79px", transformOrigin: "center center" }}>
          <div className="h-[60.997px] relative w-[76.403px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage30} />
          </div>
        </motion.div>
        {/* Decorative center splash (static) */}
        <div className="absolute flex h-[103.711px] items-center justify-center left-[177.01px] top-[182.08px] w-[103.875px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="h-[103.711px] relative w-[103.875px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage26} />
            </div>
          </div>
        </div>
        {/* Left ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 2 ? "52px" : "85px", top: hoveredCard === 2 ? "91px" : "95px", rotate: hoveredCard === 2 ? 57 : 47, width: hoveredCard === 2 ? "150px" : "130px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Right small ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 2 ? "286px" : "255px", top: hoveredCard === 2 ? "213px" : "200px", rotate: 61, width: hoveredCard === 2 ? "110px" : "100px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Bottle */}
        <div className="absolute overflow-visible" style={{ left: "148.66px", top: "25.05px", width: "116.68px", height: "305.264px" }}>
          <motion.div animate={{ scale: hoveredCard === 2 ? 1.2 : 1, y: hoveredCard === 2 ? -25 : 0, x: hoveredCard === 2 ? -5 : 0, rotate: hoveredCard === 2 ? -5.38 : 0 }} transition={cardSpring} style={{ position: "absolute", inset: 0, transformOrigin: "center bottom", overflow: "visible" }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[122.01%] left-[-72.81%] max-w-none top-[-8.74%] w-[245.61%]" src={img2502} />
            </div>
          </motion.div>
        </div>
        <div className="-translate-x-1/2 absolute h-[58.78px] left-[calc(50%+0.37px)] top-[482.9px] w-[171.522px]">
          <CardButton />
        </div>
      </motion.div>
      </div>

      {/* ─── Product Cards Row 2 ─── */}
      {/* Мохито */}
      <div className="absolute left-[297px] top-[2090px]" style={{ zIndex: hoveredCard === 3 ? 10 : 1 }} onMouseEnter={() => setHoveredCard(3)} onMouseLeave={() => setHoveredCard(null)}>
      <motion.div className="bg-[#ff604f] h-[566.462px] cursor-pointer relative rounded-[15.833px] w-[413.412px]" animate={{ scale: hoveredCard === 3 ? 1.04 : 1 }} transition={cardSpring} style={{ overflow: "visible" }}>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[106px] not-italic text-[42px] text-center text-white top-[345.36px] tracking-[-0.42px] uppercase whitespace-nowrap">мохито</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-176.71px)] not-italic opacity-75 text-[24px] text-white top-[398.14px] tracking-[-0.24px] w-[365.92px]">Кола с прохладным мятным акцентом</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[349.26px] not-italic opacity-75 text-[24px] text-center text-white top-[317px] tracking-[-0.24px] whitespace-nowrap">250 мл</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[57px] not-italic text-[36px] text-center text-white top-[460.6px] tracking-[-0.36px] whitespace-nowrap">40₽</p>
        {/* Mint splash — grows big on hover */}
        <motion.div className="absolute overflow-visible pointer-events-none" animate={{ left: hoveredCard === 3 ? -6 : 127, top: hoveredCard === 3 ? -106 : 161, width: hoveredCard === 3 ? "405px" : "138px", height: hoveredCard === 3 ? "405px" : "138px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage31} />
        </motion.div>
        {/* Mint-ice bundle (left) */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 3 ? -32 : 10, top: hoveredCard === 3 ? 60 : 100, rotate: hoveredCard === 3 ? -119 : -132, scale: hoveredCard === 3 ? 1.21 : 1 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/mint-ice.png" className="pointer-events-none" style={{ width: "160px", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Mint sprigs (right) */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 3 ? 276 : 210, top: hoveredCard === 3 ? 65 : 95, rotate: hoveredCard === 3 ? 166 : 145, scale: hoveredCard === 3 ? 1.15 : 1 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/mint.png" className="pointer-events-none" style={{ width: "130px", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Small ice cube */}
        <motion.div className="absolute" animate={{ left: hoveredCard === 3 ? "284px" : "243px", top: hoveredCard === 3 ? "246px" : "232px", rotate: hoveredCard === 3 ? 63 : 85, width: hoveredCard === 3 ? "110px" : "95px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" src="/images/ice-cube.png" className="pointer-events-none" style={{ width: "100%", height: "auto", objectFit: "contain" }} />
        </motion.div>
        {/* Center splash (static) */}
        <div className="absolute h-[103.711px] left-[176.8px] top-[182.08px] w-[103.875px]">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage26} />
        </div>
        {/* Bottle */}
        <div className="absolute overflow-visible" style={{ left: "148.66px", top: "25.05px", width: "116.68px", height: "305.264px" }}>
          <motion.div animate={{ scale: hoveredCard === 3 ? 1.28 : 1, y: hoveredCard === 3 ? -35 : 0, x: hoveredCard === 3 ? 10 : 0, rotate: hoveredCard === 3 ? 6.2 : 0 }} transition={cardSpring} style={{ position: "absolute", inset: 0, transformOrigin: "center bottom", overflow: "visible" }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[123.88%] left-[-76.13%] max-w-none top-[-16.7%] w-[252.25%]" src={img250Vk1} />
            </div>
          </motion.div>
        </div>
        <div className="-translate-x-1/2 absolute h-[58.78px] left-[calc(50%+0.37px)] top-[482.9px] w-[171.522px]">
          <CardButton />
        </div>
      </motion.div>
      </div>

      {/* Чизкейк клубничный */}
      <div className="absolute left-[730px] top-[2090px]" style={{ zIndex: hoveredCard === 4 ? 10 : 1 }} onMouseEnter={() => setHoveredCard(4)} onMouseLeave={() => setHoveredCard(null)}>
      <motion.div className="bg-[#ff604f] h-[566.462px] cursor-pointer relative rounded-[15.833px] w-[413.412px]" animate={{ scale: hoveredCard === 4 ? 1.04 : 1 }} transition={cardSpring} style={{ overflow: "visible" }}>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[35px] left-[30.34px] not-italic text-[42px] text-white top-[345.36px] tracking-[-0.42px] uppercase w-[369.68px]">чизкейк клубничный</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[349.26px] not-italic opacity-75 text-[24px] text-center text-white top-[317px] tracking-[-0.24px] whitespace-nowrap">250 мл</p>
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[57px] not-italic text-[36px] text-center text-white top-[460.6px] tracking-[-0.36px] whitespace-nowrap">40₽</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[calc(50%-176.71px)] not-italic opacity-75 text-[24px] text-white top-[427.01px] tracking-[-0.24px] whitespace-nowrap">Кремово-клубничная сладость</p>
        {/* Cheesecake splash — grows big on hover */}
        <motion.div className="absolute overflow-visible pointer-events-none" animate={{ left: hoveredCard === 4 ? -20 : 162, top: hoveredCard === 4 ? -100 : 165, width: hoveredCard === 4 ? "460px" : "98px", height: hoveredCard === 4 ? "460px" : "98px" }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage33} />
        </motion.div>
        {/* Strawberry */}
        <motion.div className="absolute overflow-visible" animate={{ left: hoveredCard === 4 ? 18 : 58, top: hoveredCard === 4 ? 70 : 120, rotate: hoveredCard === 4 ? -11 : -22, scale: hoveredCard === 4 ? 1.19 : 1 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <div className="h-[92.694px] relative w-[95.715px]">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
          </div>
        </motion.div>
        {/* Left marshmallow */}
        <motion.div className="absolute overflow-visible" animate={{ left: hoveredCard === 4 ? 9 : 51, top: hoveredCard === 4 ? 218 : 220, rotate: hoveredCard === 4 ? -20 : -8, scale: hoveredCard === 4 ? 1.28 : 1 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <div className="h-[81.985px] relative w-[98.179px]" style={{ overflow: "hidden" }}>
            <img alt="" className="absolute h-full max-w-none top-0 pointer-events-none" style={{ left: "-194.66%", width: "295.51%" }} src={imgImage35} />
          </div>
        </motion.div>
        {/* Center splash (static) */}
        <div className="absolute h-[103.711px] left-[176.8px] top-[182.08px] w-[103.875px]">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage26} />
        </div>
        {/* Cream decoration */}
        <motion.div className="absolute overflow-visible" animate={{ left: hoveredCard === 4 ? 282 : 228, top: hoveredCard === 4 ? 170 : 168, rotate: hoveredCard === 4 ? 19 : 26, scale: hoveredCard === 4 ? 1.11 : 1 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <img alt="" className="pointer-events-none" style={{ width: "105px", height: "auto", objectFit: "contain" }} src={imgImage34} />
        </motion.div>
        {/* Right marshmallow */}
        <motion.div className="absolute overflow-visible" animate={{ left: hoveredCard === 4 ? 266 : 229, top: hoveredCard === 4 ? 26 : 63, rotate: hoveredCard === 4 ? 30 : 24, scale: hoveredCard === 4 ? 1.4 : 1 }} transition={cardSpring} style={{ transformOrigin: "center center" }}>
          <div className="h-[81.985px] relative w-[98.179px]" style={{ overflow: "hidden" }}>
            <img alt="" className="absolute max-w-none pointer-events-none" style={{ height: "100%", left: "15.94%", top: "-0.6%", width: "295.51%" }} src={imgImage35} />
          </div>
        </motion.div>
        {/* Bottle */}
        <div className="absolute overflow-visible" style={{ left: "148.32px", top: "25.05px", width: "116.68px", height: "305.264px" }}>
          <motion.div animate={{ scale: hoveredCard === 4 ? 1.24 : 1, y: hoveredCard === 4 ? -30 : 0, x: hoveredCard === 4 ? -5 : 0, rotate: hoveredCard === 4 ? -5.82 : 0 }} transition={cardSpring} style={{ position: "absolute", inset: 0, transformOrigin: "center bottom", overflow: "visible" }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[124.1%] left-[-69.46%] max-w-none top-[-17.02%] w-[245.81%]" src={img2503} />
            </div>
          </motion.div>
        </div>
        <div className="-translate-x-1/2 absolute h-[58.78px] left-[calc(50%+0.37px)] top-[482.9px] w-[171.522px]">
          <CardButton />
        </div>
      </motion.div>
      </div>
    </div>
  );
}

/* ─── REVIEW CARD ─── */
function ReviewCard({
  position,
  onShuffle,
  author,
  text,
  avatar,
}: {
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
        position: "absolute",
        left: 0,
        top: 0,
        zIndex: position === "front" ? 3 : position === "middle" ? 2 : 1,
      }}
      animate={{
        rotate: position === "front" ? -8 : position === "middle" ? 0 : 8,
        x: position === "front" ? "0%" : position === "middle" ? "33%" : "66%",
      }}
      drag={isFront}
      dragElastic={0.35}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onDragEnd={(_, info) => {
        if (info.offset.x < -100) onShuffle();
      }}
      transition={{ duration: 0.35 }}
    >
      <div
        className={`h-[601px] overflow-hidden relative w-[451px] select-none${isFront ? " cursor-grab active:cursor-grabbing" : ""}`}
        style={{
          background: "rgba(255,255,255,0.14)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.25)",
          borderRadius: "24px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.18)",
        }}
      >
        {/* Avatar */}
        <img
          src={avatar}
          alt={author}
          className="absolute pointer-events-none rounded-full object-cover"
          style={{ width: 136, height: 136, left: "calc(50% - 68px)", top: 70 }}
        />
        {/* Stars */}
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-normal left-1/2 text-[24px] text-center text-white top-[254px] tracking-[-0.24px] uppercase whitespace-nowrap">★★★★★</p>
        {/* Review text */}
        <p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-normal left-1/2 text-[28px] text-center text-white top-[314px] tracking-[-0.28px] w-[397px]">{text}</p>
        {/* Divider */}
        <div className="-translate-x-1/2 absolute left-1/2 top-[482px] w-[415px]" style={{ height: 1, background: "rgba(255,255,255,0.4)" }} />
        {/* Author */}
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-normal not-italic text-[24px] text-white top-[495px] tracking-[-0.24px] whitespace-nowrap" style={{ left: "calc(50% - 50.5px)" }}>{author}</p>
      </div>
    </motion.div>
  );
}

/* ─── REVIEWS ─── */
function Reviews() {
  const [positions, setPositions] = useState<Array<"front" | "middle" | "back">>(["front", "middle", "back"]);

  const handleShuffle = () => {
    setPositions(prev => {
      const next = [...prev] as Array<"front" | "middle" | "back">;
      next.unshift(next.pop()!);
      return next;
    });
  };

  const reviews = [
    { id: 1, author: "Даниил О.", text: "Думал обычная газировка, но вкус реально отличается. И дизайн тоже цепляет.", avatar: imgAvatar3 },
    { id: 2, author: "Алексей К.", text: "Вкус прям насыщенный, не водянистый. Газировка ощущается нормально, как надо.", avatar: imgAvatar2 },
    { id: 3, author: "Марина С.", text: "Берём уже не первый раз. Нравится, что вкус не «химозный», а более чистый.", avatar: imgAvatar1 },
  ];

  return (
    <motion.div className="absolute bg-[#ff604f] h-[1025px] left-0 overflow-clip rounded-tl-[30px] rounded-tr-[30px] top-[6486px] w-[1440px]"
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }}>
      <motion.p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[91px] left-[calc(50%+0.5px)] not-italic text-[90px] text-center text-white top-[120px] tracking-[-0.9px] uppercase whitespace-nowrap"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1 }}>попробуй сам</motion.p>

      {/* Fan of draggable cards — drag front card left to shuffle */}
      <div style={{ position: "absolute", left: "calc(50% - 375px)", top: "262px", width: "451px", height: "658px", overflow: "visible" }}>
        {reviews.map((review, index) => (
          <ReviewCard
            key={review.id}
            position={positions[index]}
            onShuffle={handleShuffle}
            author={review.author}
            text={review.text}
            avatar={review.avatar}
          />
        ))}
      </div>

      {/* Drag hint */}
      <div style={{ position: "absolute", bottom: 52, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <motion.div
          animate={{ x: [-18, 18, -18] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          style={{ display: "flex", alignItems: "center", gap: 6 }}
        >
          <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: 0.4 }}>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 22, lineHeight: 1 }}>←</span>
          </motion.div>
          <img
            src="/images/drag-hand.svg"
            alt=""
            style={{ width: 48, height: 48, filter: "brightness(0) invert(1)", opacity: 0.85 }}
          />
          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", delay: 0.4 }}>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 22, lineHeight: 1 }}>→</span>
          </motion.div>
        </motion.div>
        <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 18, color: "rgba(255,255,255,0.6)", letterSpacing: "-0.18px" }}>потяни карточку</p>
      </div>
    </motion.div>
  );
}

/* ─── News ─── */
function News() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const CARD_W = 339;
  const GAP = 24;
  const STEP = CARD_W + GAP;
  const VIEWPORT_W = 1310;

  const total = articles.length;
  const maxSlide = total - Math.floor(VIEWPORT_W / STEP);
  const prev = () => setCurrent(c => Math.max(0, c - 1));
  const next = () => setCurrent(c => Math.min(maxSlide, c + 1));

  const sliderSpring = { type: "spring", stiffness: 300, damping: 35 } as const;

  return (
    <motion.div className="absolute bg-[#ff604f] h-[960px] left-0 rounded-tl-[30px] rounded-tr-[30px] top-[7488px] w-[1440px]"
      style={{ overflow: "hidden" }}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }}>

      <motion.p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[91px] left-[calc(50%+0.5px)] not-italic text-[90px] text-center text-white top-[120px] tracking-[-0.9px] uppercase whitespace-nowrap"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1 }}>будьте в курсе</motion.p>

      {/* Slider viewport */}
      <div style={{ position: "absolute", left: 80, top: 361, width: VIEWPORT_W, height: 432, overflow: "hidden" }}>
        <motion.div
          style={{ display: "flex", gap: GAP, cursor: "grab" }}
          animate={{ x: -current * STEP }}
          transition={sliderSpring}
          drag="x"
          dragConstraints={{ left: -maxSlide * STEP, right: 0 }}
          dragElastic={0.08}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) next();
            else if (info.offset.x > 60) prev();
          }}
        >
          {articles.map((article, i) => (
            <div
              key={i}
              onClick={() => navigate(`/news/${article.id}`)}
              style={{ flexShrink: 0, width: CARD_W, height: 432, borderRadius: 12, overflow: "hidden", position: "relative", cursor: "pointer" }}
            >
              <img alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} src={article.image} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,0.65) 100%)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 20px 20px" }}>
                <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 22, color: "#fff", letterSpacing: "-0.22px", marginBottom: 8, lineHeight: 1.2 }}>{article.title}</p>
                <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.85)", letterSpacing: "-0.14px", marginBottom: 12, lineHeight: 1.4 }}>{article.paragraphs[0]}</p>
                <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 16, color: "#fff", letterSpacing: "-0.16px" }}>Подробнее →</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Left arrow */}
      {current > 0 && (
        <button onClick={prev} style={{ position: "absolute", left: 30, top: 361 + 432 / 2 - 22, width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.25)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
          <span style={{ color: "#fff", fontSize: 20, lineHeight: 1 }}>‹</span>
        </button>
      )}
      {/* Right arrow */}
      {current < maxSlide && (
        <button onClick={next} style={{ position: "absolute", right: 30, top: 361 + 432 / 2 - 22, width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.25)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
          <span style={{ color: "#fff", fontSize: 20, lineHeight: 1 }}>›</span>
        </button>
      )}

      {/* Dots */}
      <div style={{ position: "absolute", left: "50%", top: 849, transform: "translateX(-50%)", display: "flex", gap: 10, alignItems: "center" }}>
        {Array.from({ length: maxSlide + 1 }).map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 24 : 10, height: 10, borderRadius: 5, background: i === current ? "#fff" : "rgba(255,255,255,0.4)", border: "none", cursor: "pointer", padding: 0, transition: "width 0.3s" }} />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Form types & helpers ─── */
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
  if (key !== "company" && !val.trim()) return "обязательное поле";
  return null;
};

/* ─── Success popup (portaled to body) ─── */
function SuccessPopup({ onClose }: { onClose: () => void }) {
  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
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
          background: "#ff604f",
          borderRadius: 32,
          padding: "56px 64px 52px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 24,
          boxShadow: "0 32px 80px rgba(255,96,79,0.35), 0 0 0 1px rgba(255,255,255,0.15)",
          minWidth: 440,
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 340, damping: 18, delay: 0.12 }}
          style={{
            width: 88, height: 88, borderRadius: "50%",
            background: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 12px 32px rgba(0,0,0,0.12)",
          }}
        >
          <span style={{ color: "#ff604f", fontSize: 44, lineHeight: 1, fontFamily: "sans-serif" }}>✓</span>
        </motion.div>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 42, color: "#fff",
            textTransform: "uppercase", letterSpacing: "-0.42px", margin: "0 0 12px", lineHeight: 1 }}>
            Отправлено!
          </p>
          <p style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 22, color: "rgba(255,255,255,0.82)",
            letterSpacing: "-0.22px", margin: 0, lineHeight: 1.55 }}>
            Мы свяжемся с вами<br />в ближайшее время
          </p>
        </div>
        <button
          onClick={onClose}
          style={{
            marginTop: 8,
            background: "#fff", border: "none", borderRadius: 40,
            padding: "14px 40px", cursor: "pointer",
            fontFamily: "'Coolvetica:Regular', sans-serif",
            fontSize: 24, color: "#ff604f", letterSpacing: "-0.24px",
          }}
        >
          закрыть
        </button>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/* ─── Send button (form) ─── */
function SendButton({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  const grad = "linear-gradient(to bottom, #FFFFFF 0%, #FFCFCF 100%)";
  const spring = { type: "spring", mass: 1, stiffness: 600, damping: 15 } as const;
  return (
    <div
      style={{ position: "absolute", left: "calc(50% - 167.3px)", top: "706px", width: "334.597px", height: "84.88px", cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <motion.div
        animate={{ x: hovered ? -12 : 0 }}
        transition={spring}
        style={{
          position: "absolute", top: 0, right: 0, bottom: 0, left: "96px",
          background: hovered ? grad : "white",
          borderRadius: "49px",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.2s ease",
        }}
      >
        <span style={{ color: "#ff604f", fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: "28px", letterSpacing: "-0.3px" }}>отправить</span>
      </motion.div>
      <div style={{
        position: "absolute", top: 0, left: 0, width: "84.88px", height: "84.88px",
        background: hovered ? grad : "white",
        borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "background 0.2s ease",
      }}>
        <motion.img
          animate={{ rotate: hovered ? -65 : -135 }}
          transition={spring}
          alt="" src={imgSendArrow}
          style={{ width: "44px", height: "44px" }}
        />
      </div>
    </div>
  );
}

/* ─── FORM ─── */
function Form() {
  const [values, setValues] = useState<Record<FormKey, string>>({ name: "", email: "", phone: "", company: "" });
  const [focused, setFocused] = useState<FormKey | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = () => {
    setAttempted(true);
    const hasErrors = (["name", "email", "phone"] as const).some(k => !!getFieldError(k, values[k]));
    if (hasErrors) {
      setShakeKey(k => k + 1);
    } else {
      setSuccess(true);
      setValues({ name: "", email: "", phone: "", company: "" });
      setAttempted(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {success && <SuccessPopup onClose={() => setSuccess(false)} />}
      </AnimatePresence>
      <motion.div className="absolute bg-[#ff604f] h-[1526px] left-0 overflow-clip rounded-[30px] top-[8425px] w-[1440px]"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }}>
        <motion.p className="-translate-x-1/2 absolute font-['Coolvetica:Regular',sans-serif] leading-[91px] left-1/2 not-italic text-[90px] text-center text-white top-[120px] tracking-[-0.9px] uppercase whitespace-nowrap"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.35, delay: 0.1 }}>хотите сотрудничать?</motion.p>
        {/* Large logo watermark */}
        <div className="-translate-x-1/2 absolute flex h-[601px] items-center justify-center left-1/2 top-[739px] w-[1198px] cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="flex-none rotate-90">
            <img alt="" className="h-[1198px] w-[601px]" src={imgLogoLarge} />
          </div>
        </div>
        {/* Form fields */}
        <div className="-translate-x-1/2 absolute left-1/2 w-[646px] flex flex-col" style={{ top: "302px", gap: "12px" }}>
          {FORM_FIELDS.map(({ ph, tp, key }) => {
            const val = values[key];
            const err = attempted ? getFieldError(key, val) : null;
            const isFocused = focused === key;
            const borderColor = err ? "rgba(255,220,160,1)" : (isFocused || val) ? "#fff" : "rgba(255,255,255,0.55)";
            return (
              <motion.div
                key={key}
                className="relative"
                animate={err ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
                transition={{ duration: 0.38 }}
                {...(err ? { key: `${key}-${shakeKey}` } : {})}
              >
                <div aria-hidden="true" style={{
                  position: "absolute", inset: 0, border: `2px solid ${borderColor}`,
                  borderRadius: 70, pointerEvents: "none", transition: "border-color 0.2s",
                }} />
                <input
                  type={tp}
                  placeholder={ph}
                  value={val}
                  onChange={e => setValues(prev => ({ ...prev, [key]: e.target.value }))}
                  onFocus={() => setFocused(key)}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-none outline-none rounded-[70px] text-white tracking-[-0.28px] placeholder:text-white placeholder:opacity-70"
                  style={{ fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: "28px", padding: "24px 36px" }}
                />
                {err && (
                  <p style={{
                    position: "absolute", right: 28, top: "50%", transform: "translateY(-50%)",
                    fontFamily: "'Coolvetica:Regular', sans-serif", fontSize: 16,
                    color: "rgba(255,220,160,1)", margin: 0, pointerEvents: "none",
                    letterSpacing: "-0.16px",
                  }}>
                    {err}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
        {/* Send button */}
        <SendButton onClick={handleSubmit} />
        {/* Decorative icon — floating */}
        <motion.div
          className="absolute flex h-[434.619px] items-center justify-center left-[946px] top-[541px] w-[467.545px]"
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
        >
          <div className="flex-none rotate-[-10.4deg]">
            <img alt="" className="h-[367px] w-[408px]" src={imgDecorForm} />
          </div>
        </motion.div>
        {/* Footer */}
        <p className="absolute font-['Coolvetica:Regular',sans-serif] h-[32px] leading-[normal] left-[79px] not-italic text-[28px] text-white top-[1432px] tracking-[-0.28px] w-[162px]">© Storm, 2026</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[28px] left-[977px] not-italic text-[28px] text-white top-[1431px] tracking-[-0.28px] whitespace-nowrap">политика конфиденциальности</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[420px] not-italic text-[28px] text-white top-[1432px] tracking-[-0.28px] whitespace-nowrap hover:opacity-70 transition-opacity duration-200 cursor-pointer" onClick={() => scrollTo(997)}>о нас</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[529px] not-italic text-[28px] text-white top-[1432px] tracking-[-0.28px] whitespace-nowrap hover:opacity-70 transition-opacity duration-200 cursor-pointer" onClick={() => scrollTo(3758)}>продукция</p>
        <p className="absolute font-['Coolvetica:Regular',sans-serif] leading-[normal] left-[704px] not-italic text-[28px] text-white top-[1432px] tracking-[-0.28px] whitespace-nowrap hover:opacity-70 transition-opacity duration-200 cursor-pointer" onClick={() => scrollTo(6486)}>отзывы</p>
        <a href="https://podpisait.ru/" target="_blank" rel="noopener noreferrer"
          className="absolute left-1/2 -translate-x-1/2 top-[1476px] flex items-center gap-2 no-underline opacity-60 hover:opacity-90 transition-opacity duration-200">
          <span className="font-['Coolvetica:Regular',sans-serif] text-[22px] text-white tracking-[-0.22px]">разработано</span>
          <img src={_podpisait} alt="Подписайт" className="h-[22px] w-auto" />
        </a>
      </motion.div>
    </>
  );
}

/* ─── ROOT ─── */
export default function Frame() {
  return (
    <div className="bg-[#ff604f] relative size-full">
      <Hero />
      <AboutSection />
      <Advantages />
      <Products />
      <Reviews />
      <News />
      <Form />
    </div>
  );
}
