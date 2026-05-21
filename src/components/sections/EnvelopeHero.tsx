"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";

export default function EnvelopeHero() {
  const [isOpened, setIsOpened] = useState(false);
  const [showWebsite, setShowWebsite] = useState(false);

  // Disable scroll when the envelope is closed
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpened]);

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    // Dispatch event to play wedding music
    window.dispatchEvent(new Event("playWeddingMusic"));

    // Hide overlay completely after animation finishes
    setTimeout(() => {
      setShowWebsite(true);
    }, 1200);
  };

  return (
    <>
      <AnimatePresence>
        {!showWebsite && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] px-4 overflow-hidden"
            exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
          >
            {/* Ambient Background Glow inside Envelope Screen */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)] pointer-events-none" />

            {/* Envelope Container */}
            <motion.div
              className="relative w-full max-w-lg aspect-[3/4] md:aspect-[4/5] rounded-2xl glassmorphism envelope-shadow flex flex-col justify-between p-8 border-2 border-gold-500/30 text-center overflow-hidden"
              initial={{ scale: 0.92, opacity: 0, y: 50 }}
              animate={{
                scale: isOpened ? 1.05 : 1,
                opacity: 1,
                y: isOpened ? -200 : 0,
              }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Islamic Calligraphic header ornament */}
              <div className="flex flex-col items-center mt-4">
                <span className="text-gold-500 font-serif text-sm tracking-[0.25em] uppercase mb-1">
                  The Wedding Invitation
                </span>
                <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
              </div>

              {/* Invitation Card Body text */}
              <div className="flex flex-col items-center my-6">
                <p className="text-xs text-gold-200/60 font-sans tracking-[0.2em] uppercase mb-4">
                  We Cordially Invite You To Celebrate The Union Of
                </p>

                <h1 className="font-cinzel text-3xl md:text-4xl font-semibold tracking-wide text-gold-400 leading-tight">
                  {WEDDING_CONFIG.groom.name}
                  <span className="block font-great-vibes text-4xl my-2 text-gold-200 lowercase">
                    &
                  </span>
                  {WEDDING_CONFIG.bride.name}
                </h1>
              </div>

              {/* Envelope Seal Area */}
              <div className="flex flex-col items-center mb-8 relative">
                {!isOpened ? (
                  <>
                    <p className="text-[11px] text-gold-300/50 font-sans uppercase tracking-[0.3em] mb-4">
                      Tap Seal To Open Invitation
                    </p>

                    {/* Animated Pulsing Wax Seal */}
                    <motion.button
                      onClick={handleOpenEnvelope}
                      className="relative w-20 h-20 rounded-full flex items-center justify-center cursor-pointer group"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Outermost pulsing ring */}
                      <span className="absolute inset-0 rounded-full border border-gold-500/30 animate-ping opacity-75" />
                      
                      {/* Secondary glowing ring */}
                      <span className="absolute -inset-2 rounded-full bg-gradient-to-br from-gold-600/10 to-gold-400/20 blur-md group-hover:from-gold-500/20" />

                      {/* Main Wax Seal Circle */}
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-600 via-gold-400 to-gold-700 text-luxury-black flex items-center justify-center font-bold shadow-2xl border border-gold-300/40 relative active:translate-y-[1px]">
                        <Heart className="w-7 h-7 text-luxury-black/90 fill-luxury-black/30" />
                        {/* Metallic shining reflection */}
                        <div className="absolute top-0 left-0 w-full h-full rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none" />
                      </div>
                    </motion.button>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-gold-400 font-serif tracking-widest text-sm uppercase"
                  >
                    Opening Invite...
                  </motion.div>
                )}
              </div>

              {/* Footer text */}
              <p className="text-[10px] text-gold-300/40 tracking-wider">
                {WEDDING_CONFIG.eventDateDisplay}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Fullscreen Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-between items-center text-center p-6 md:p-12 overflow-hidden z-10 select-none"
      >
        {/* Background Overlay Dark Blurs */}
        <div className="absolute inset-0 bg-[#070707] z-[-2]" />
        
        {/* Cinematic Backdrop Spotlights */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-gold-600/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] md:w-[700px] h-[350px] md:h-[700px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Islamic Ornament Top Header */}
        <motion.div
          className="flex flex-col items-center mt-12 md:mt-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Custom Elegant Islamic Bismillah Calligraphy Render */}
          <div className="text-gold-500 font-cinzel text-[11px] md:text-xs tracking-[0.3em] uppercase mb-4">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
          <div className="text-gold-200/60 font-sans text-[10px] md:text-[11px] tracking-[0.2em] uppercase">
            In the Name of Allah, the Most Beneficent, the Most Merciful
          </div>
        </motion.div>

        {/* Central Couple Typography names */}
        <div className="my-auto flex flex-col items-center px-4 max-w-4xl z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="flex flex-col items-center"
          >
            {/* Top decorative flourish */}
            <div className="font-great-vibes text-gold-500 text-3xl md:text-4xl opacity-70 mb-3">
              ﷽
            </div>

            <p className="text-xs md:text-sm text-gold-200/50 font-sans tracking-[0.25em] uppercase mb-8">
              The Wedding Invitation Of
            </p>

            <h2 className="font-cinzel text-5xl md:text-7xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-gold-100 via-gold-400 to-gold-100 py-3 leading-tight select-text">
              {WEDDING_CONFIG.groom.name}
            </h2>

            <motion.div
              className="font-great-vibes text-4xl md:text-6xl text-gold-200 my-4 lowercase"
              initial={{ rotate: -10, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              and
            </motion.div>

            <h2 className="font-cinzel text-5xl md:text-7xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-gold-100 via-gold-400 to-gold-100 py-3 leading-tight select-text">
              {WEDDING_CONFIG.bride.name}
            </h2>

            {/* Bottom divider ornament */}
            <div className="flex items-center gap-4 mt-8 w-64 justify-center">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gold-500/50" />
              <Heart className="w-3 h-3 text-gold-500 fill-gold-500/20" />
              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-gold-500/50" />
            </div>
          </motion.div>

          {/* Save the date info */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1 }}
          >
            <p className="font-cinzel text-gold-200 text-lg md:text-xl tracking-widest font-medium">
              {WEDDING_CONFIG.eventDateDisplay}
            </p>
            <p className="text-[11px] md:text-xs text-gold-500/60 font-sans tracking-[0.2em] uppercase mt-2">
              Save The Date
            </p>
          </motion.div>
        </div>

        {/* Bottom Scroll Down reminder */}
        <motion.div
          className="flex flex-col items-center mb-6 text-gold-500/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <a href="#countdown" className="flex flex-col items-center group cursor-pointer">
            <span className="text-[9px] md:text-[10px] font-sans tracking-[0.3em] uppercase mb-2 group-hover:text-gold-200 transition-colors">
              Scroll To View Details
            </span>
            <ChevronDown className="w-5 h-5 animate-bounce text-gold-400 group-hover:text-gold-200" />
          </a>
        </motion.div>
      </section>
    </>
  );
}
