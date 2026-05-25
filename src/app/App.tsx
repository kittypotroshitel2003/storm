import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Frame from "../imports/Frame";
import FrameMobile, { MOBILE_CANVAS_HEIGHT } from "../imports/FrameMobile";
import FrameTablet, { TABLET_CANVAS_HEIGHT } from "../imports/FrameTablet";
import ArticlePage from "./ArticlePage";
import CookieBanner from "./CookieBanner";

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 9951;
const MOBILE_DESIGN_WIDTH = 360;
const TABLET_DESIGN_WIDTH = 768;

type Layout = "mobile" | "tablet" | "desktop";

function getLayout(w: number): Layout {
  if (w < 768) return "mobile";
  if (w < 1200) return "tablet";
  return "desktop";
}

function MainPage() {
  const [layout, setLayout] = useState<Layout>(() => getLayout(window.innerWidth));
  const [scale, setScale] = useState(() => window.innerWidth / DESIGN_WIDTH);
  const [mobileScale, setMobileScale] = useState(() => window.innerWidth / MOBILE_DESIGN_WIDTH);
  const [tabletScale, setTabletScale] = useState(() => window.innerWidth / TABLET_DESIGN_WIDTH);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setLayout(getLayout(w));
      setScale(w / DESIGN_WIDTH);
      setMobileScale(w / MOBILE_DESIGN_WIDTH);
      setTabletScale(w / TABLET_DESIGN_WIDTH);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (layout === "mobile") {
    return (
      <div style={{ width: "100%", overflowX: "hidden", height: `${MOBILE_CANVAS_HEIGHT * mobileScale}px` }}>
        <div style={{ width: MOBILE_DESIGN_WIDTH, height: MOBILE_CANVAS_HEIGHT, transform: `scale(${mobileScale})`, transformOrigin: "top left" }}>
          <FrameMobile />
        </div>
      </div>
    );
  }

  if (layout === "tablet") {
    return (
      <div style={{ width: "100%", overflowX: "hidden", height: `${TABLET_CANVAS_HEIGHT * tabletScale}px` }}>
        <div style={{ width: TABLET_DESIGN_WIDTH, height: TABLET_CANVAS_HEIGHT, transform: `scale(${tabletScale})`, transformOrigin: "top left" }}>
          <FrameTablet />
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full bg-[#ff604f] overflow-hidden flex justify-center"
      style={{ height: `${DESIGN_HEIGHT * scale}px` }}
    >
      <div
        className="origin-top shrink-0"
        style={{
          width: `${DESIGN_WIDTH}px`,
          height: `${DESIGN_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        <Frame />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/news/:id" element={<ArticlePage />} />
      </Routes>
      <CookieBanner />
    </BrowserRouter>
  );
}
