import { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis } from "lenis/react";
import PageIntro from "./PageIntro";
import Services from "./Services";
import TestimonialSlider from "./TestimonialSlider";
import HandyToKnow from "./HandyToKnow";
import Footer from "./Footer";
import Works from "./Works";

// import BrandMarquee from "./BrandMarquee";

import { useLenis } from "lenis/react";
import { prefersReducedMotion, scrollDuration, scrollEasing } from "./lib/motion";

// Register GSAP ScrollTrigger once at module scope
gsap.registerPlugin(ScrollTrigger);

// Mobile browsers shrink/grow the viewport when the URL bar collapses. Without
// this, ScrollTrigger re-measures mid-scroll and every pinned/scrubbed section
// jumps or collapses its spacing.
ScrollTrigger.config({ ignoreMobileResize: true });

// CSS can't reach GSAP, so honour `prefers-reduced-motion` here too: run the
// global timeline at 1000x so reveals resolve immediately instead of sliding.
const REDUCED_MOTION = prefersReducedMotion();
if (REDUCED_MOTION) gsap.globalTimeline.timeScale(1000);

function App() {
  const lenis = useLenis();
  const scrollToContact = () => {
    lenis?.scrollTo("#contact", {
      duration: scrollDuration(),
      easing: scrollEasing,
    });
  };

  const lenisRef = useRef(null);

  useEffect(() => {
    // Connect GSAP ticker to Lenis RAF loop without blocking on mount
    const update = (time) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    // gsap.ticker.lagSmoothing(0);
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  // Re-measure ScrollTrigger once fonts/images settle and whenever the viewport
  // changes shape. Without this, anything that grows after mount keeps stale
  // start/end values — which is what produces the giant empty gaps and a hero
  // that stays stuck in its "hidden" split-text state.
  useEffect(() => {
    let raf;
    const refresh = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const timer = setTimeout(refresh, 500);
    window.addEventListener("resize", refresh);
    window.addEventListener("orientationchange", refresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("orientationchange", refresh);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={
        REDUCED_MOTION
          ? { autoRaf: false, smoothWheel: false }
          : { autoRaf: false, lerp: 0.085, wheelMultiplier: 1 }
      }
    >
      {" "}
      {/*duration: 1.3  */}
      <PageIntro scrollToContact={scrollToContact}  />
      <Works />
      <Services scrollToContact={scrollToContact} />
      {/* Temporary spacer so you can test scrolling immediately */}
      {/* <div style={{ height: "200vh", background: "#f0f0f0" }}>
        <h2 className="p-10 text-2xl font-bold text-black">Content below the fold</h2>
      </div> */}
      {/* <div style={{ height: "200vh", background: "#f0f0f0" }}></div> */}
      <TestimonialSlider />
      <HandyToKnow />
      <Footer />
    </ReactLenis>
  );
}

export default App;
