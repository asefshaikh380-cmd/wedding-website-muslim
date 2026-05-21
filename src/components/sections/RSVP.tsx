"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Users, User, Send, Check } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import GlassCard from "../ui/GlassCard";

export default function RSVP() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [attendance, setAttendance] = useState("Joyfully Accept All Events");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const incrementGuests = () => setGuests((prev) => Math.min(prev + 1, 10));
  const decrementGuests = () => setGuests((prev) => Math.max(prev - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);

    // Build the beautiful template string
    let message = WEDDING_CONFIG.whatsappTemplate
      .replace("[NAME]", name.trim())
      .replace("[GUESTS]", guests.toString())
      .replace("[ATTENDANCE]", attendance)
      .replace("[NOTES]", notes.trim() ? notes.trim() : "None");

    // URL encode the message text
    const encodedText = encodeURIComponent(message);
    
    // Build target WhatsApp link (using universal api.whatsapp.com format)
    const whatsAppNumberFormatted = WEDDING_CONFIG.rsvpWhatsAppNumber.replace(/\D/g, "");
    const whatsAppLink = `https://api.whatsapp.com/send?phone=${whatsAppNumberFormatted}&text=${encodedText}`;

    // Redirect guest after a micro delay for visual satisfaction
    setTimeout(() => {
      window.open(whatsAppLink, "_blank");
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <section
      id="rsvp"
      className="relative py-24 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden z-10"
    >
      {/* Background glow highlights */}
      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] bg-gold-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-3xl w-full flex flex-col items-center gap-16 relative">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center animate-fade-in"
        >
          <span className="text-gold-500 font-serif text-[11px] md:text-xs tracking-[0.25em] uppercase mb-2">
            Confirm Presence
          </span>
          <h3 className="font-cinzel text-2xl md:text-3xl font-semibold text-gold-100 uppercase tracking-widest">
            R.S.V.P Invitation
          </h3>
          <div className="h-[1px] w-20 bg-gold-500/40 mt-3" />
        </motion.div>

        {/* RSVP Form Card Wrapper */}
        <div className="w-full px-2 max-w-xl">
          <GlassCard className="border border-gold-500/15 p-6 md:p-10 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              {/* Full Name Input Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="rsvp-name" className="text-[11px] text-gold-300 font-sans tracking-widest uppercase font-medium flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-gold-500" />
                  Your Full Name
                </label>
                <input
                  type="text"
                  id="rsvp-name"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-luxury-black/60 border border-gold-500/25 rounded-lg px-4 py-3 text-sm text-gold-100 placeholder:text-gold-500/40 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40 transition-all font-sans"
                />
              </div>

              {/* Guest Count Counter */}
              <div className="flex items-center justify-between py-2 border-y border-gold-500/10">
                <span className="text-[11px] text-gold-300 font-sans tracking-widest uppercase font-medium flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-gold-500" />
                  Number of Guests
                </span>
                
                <div className="flex items-center gap-3.5">
                  {/* Decrement */}
                  <button
                    type="button"
                    onClick={decrementGuests}
                    disabled={guests <= 1}
                    className="w-8 h-8 rounded-full border border-gold-500/30 text-gold-400 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-500/10 active:scale-95 flex items-center justify-center font-sans text-lg font-bold cursor-pointer transition-colors"
                  >
                    -
                  </button>
                  {/* Value */}
                  <span className="font-cinzel text-lg font-bold text-gold-200 w-4 text-center select-all">
                    {guests}
                  </span>
                  {/* Increment */}
                  <button
                    type="button"
                    onClick={incrementGuests}
                    disabled={guests >= 10}
                    className="w-8 h-8 rounded-full border border-gold-500/30 text-gold-400 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-500/10 active:scale-95 flex items-center justify-center font-sans text-lg font-bold cursor-pointer transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Attendance Options Selector */}
              <div className="flex flex-col gap-2">
                <label htmlFor="rsvp-attendance" className="text-[11px] text-gold-300 font-sans tracking-widest uppercase font-medium flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-gold-500" />
                  Confirm Attendance
                </label>
                <div className="relative">
                  <select
                    id="rsvp-attendance"
                    value={attendance}
                    onChange={(e) => setAttendance(e.target.value)}
                    className="w-full bg-luxury-black/60 border border-gold-500/25 rounded-lg px-4 py-3 text-sm text-gold-100 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40 cursor-pointer transition-all font-sans appearance-none"
                  >
                    <option value="Joyfully Accept All Events" className="bg-luxury-gray text-gold-100">Joyfully Accept All Events</option>
                    <option value="Joyfully Accept Nikah Only" className="bg-luxury-gray text-gold-100">Joyfully Accept Nikah Only</option>
                    <option value="Joyfully Accept Walima Only" className="bg-luxury-gray text-gold-100">Joyfully Accept Walima Only</option>
                    <option value="Regretfully Decline" className="bg-luxury-gray text-gold-100">Regretfully Decline</option>
                  </select>
                  {/* Custom arrow down */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gold-500 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Special Wishes / Dietary Notes text area */}
              <div className="flex flex-col gap-2">
                <label htmlFor="rsvp-notes" className="text-[11px] text-gold-300 font-sans tracking-widest uppercase font-medium flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-gold-500" />
                  Special Wishes / Dietary Notes
                </label>
                <textarea
                  id="rsvp-notes"
                  rows={3}
                  placeholder="Leave a message for the bride & groom (optional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-luxury-black/60 border border-gold-500/25 rounded-lg px-4 py-3 text-sm text-gold-100 placeholder:text-gold-500/40 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/40 transition-all font-sans resize-none"
                />
              </div>

              {/* WhatsApp Submit Action Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting || !name.trim()}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-gradient-to-br from-gold-500 via-gold-400 to-gold-600 disabled:opacity-40 disabled:cursor-not-allowed text-luxury-black font-sans text-xs tracking-widest font-bold uppercase shadow-lg shadow-gold-500/10 cursor-pointer transition-all duration-300 active:scale-[0.98] mt-2 relative overflow-hidden"
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <span>Opening WhatsApp...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-luxury-black fill-luxury-black shrink-0" />
                    Submit RSVP via WhatsApp
                  </>
                )}
              </motion.button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
