import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const SplashScreen = ({ onComplete }) => {
  const [stage, setStage] = useState(() => {
    if (typeof window === "undefined" || typeof sessionStorage === "undefined") {
      return "finished";
    }
    return sessionStorage.getItem("hasSeenSplash") ? "finished" : "entering";
  });
  const [initialScale] = useState(() =>
    typeof window !== "undefined" && window.innerWidth >= 640 ? 2.5 : 1.85
  );
  const [dockDelta, setDockDelta] = useState({ x: 0, y: 0 });
  const originRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (stage === "entering") {
      const dockTimer = setTimeout(() => {
        const navEl = document.querySelector('[data-nav-wordmark="true"]');
        const originEl = originRef.current;

        if (navEl && originEl) {
          const navRect = navEl.getBoundingClientRect();
          const originRect = originEl.getBoundingClientRect();
          setDockDelta({
            x:
              navRect.left +
              navRect.width / 2 -
              (originRect.left + originRect.width / 2),
            y:
              navRect.top +
              navRect.height / 2 -
              (originRect.top + originRect.height / 2),
          });
        }

        setStage("docking");
      }, 1050);
      return () => clearTimeout(dockTimer);
    }

    if (stage === "docking") {
      const finishTimer = setTimeout(() => {
        setStage("finished");
        sessionStorage.setItem("hasSeenSplash", "true");
        if (onCompleteRef.current) onCompleteRef.current();
      }, 1200);
      return () => clearTimeout(finishTimer);
    }

    if (stage === "finished" && onCompleteRef.current) {
      onCompleteRef.current();
    }
    return undefined;
  }, [stage]);

  if (stage === "finished") {
    return null;
  }

  const firstText = "first";
  const impressionText = "impression";
  const isDocking = stage === "docking";

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center ${
        isDocking ? "pointer-events-none" : "pointer-events-auto"
      }`}
      initial={false}
      animate={{
        backgroundColor: isDocking
          ? "rgba(255, 255, 255, 0)"
          : "rgba(255, 255, 255, 1)",
      }}
      transition={{
        duration: 0.85,
        delay: isDocking ? 0.1 : 0,
        ease: "easeOut",
      }}
    >
      {/* Untransformed reference box matching exact Navbar wordmark typography */}
      <div ref={originRef} className="inline-flex items-center justify-center">
        <motion.div
          initial={{ x: 0, y: 0, scale: initialScale }}
          animate={
            isDocking
              ? { x: dockDelta.x, y: dockDelta.y, scale: 1 }
              : { x: 0, y: 0, scale: initialScale }
          }
          transition={{
            duration: 1.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: "center center" }}
          className="flex items-center font-bold tracking-tight text-[var(--text-primary)] text-xl sm:text-2xl will-change-transform select-none"
        >
          <motion.div
            className="flex text-[var(--theme-red-start)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {firstText.split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.32,
              ease: "easeOut",
            }}
            className="ml-0.5"
          >
            {impressionText}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SplashScreen;
