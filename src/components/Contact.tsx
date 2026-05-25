import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, Compass, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    gamerTag: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ gamerTag: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section
      id="contact-section"
      className="relative py-24 bg-neutral-950"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-accent" />
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-bold">CONTACT SECTOR</span>
          </div>
          <h2 className="font-display font-black text-3.5xl sm:text-5xl text-white uppercase tracking-tight">
            GET IN TOUCH WITH US
          </h2>
          <p className="font-sans text-neutral-400 max-w-lg mt-2 text-sm">
            Stop by our cafe to play or message us. We are always ready to book group party slots and weekend play sessions.
          </p>
        </div>

        {/* CONTAINER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: FORM & INFO TILES (7 COLS) */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            {/* Info Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Phone Node */}
              <a 
                href="tel:+919769716349" 
                className="group p-5 rounded-lg border border-white/5 bg-neutral-900/40 hover:border-accent transition duration-300"
              >
                <div className="p-2 w-10 h-10 rounded bg-[#22c55e]/10 border border-[#22c55e]/20 text-[#22c55e] flex items-center justify-center mb-4 transition group-hover:scale-110">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <span className="font-mono text-[10px] text-neutral-500 uppercase font-semibold">CALL US Direct</span>
                <span className="font-display font-bold text-sm text-white block mt-1">+91 97697 16349</span>
              </a>

              {/* Email Node */}
              <a 
                href="mailto:matrix.gaming@gmail.com" 
                className="group p-5 rounded-lg border border-white/5 bg-neutral-900/40 hover:border-accent transition duration-300"
              >
                <div className="p-2 w-10 h-10 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4 transition group-hover:scale-110">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <span className="font-mono text-[10px] text-neutral-500 uppercase font-semibold">EMAIL</span>
                <span className="font-display font-bold text-xs sm:text-sm text-white block mt-1 truncate">matrix.gaming@gmail.com</span>
              </a>

              {/* Address Node */}
              <div className="p-5 rounded-lg border border-white/5 bg-neutral-900/40 sm:col-span-1">
                <div className="p-2 w-10 h-10 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <span className="font-mono text-[10px] text-neutral-500 uppercase font-semibold">OUR CAFE ADDRESS</span>
                <span className="font-display font-semibold text-[11px] text-white block mt-1 leading-normal max-w-[190px]">
                  Shop No. 9, Patel Heritage, Sector 7, Kharghar, Navi Mumbai
                </span>
              </div>
            </div>

            {/* CYBERPUNK FEEDBACK CONTACT FORM */}
            <div className="cyber-glass p-6 rounded-lg border border-white/5 relative">
              <h3 className="font-display font-bold text-sm text-white tracking-widest uppercase mb-6 pb-2 border-b border-white/5 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-accent" /> SEND US A MESSAGE
              </h3>

              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center justify-center">
                  <div className="p-2 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 mb-4 animate-bounce">
                    <Send className="w-6 h-6" />
                  </div>
                  <span className="font-display font-black text-white text-lg block uppercase tracking-wide">MESSAGE SENT!</span>
                  <p className="font-mono text-[10px] text-neutral-400 max-w-xs mt-2 leading-relaxed">
                    Message successfully sent. Our Matrix cafe team will get back to your number or email within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* GAMER TAG */}
                    <div className="flex flex-col gap-1 text-left relative">
                      <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Your Name:</label>
                      <input
                        id="form-gamertag"
                        type="text"
                        required
                        value={formData.gamerTag}
                        onChange={(e) => setFormData({ ...formData, gamerTag: e.target.value })}
                        placeholder="e.g. Varun Sharma"
                        className="p-3 bg-neutral-950 border border-white/5 rounded text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent transition"
                      />
                    </div>

                    {/* EMAIL */}
                    <div className="flex flex-col gap-1 text-left relative">
                      <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Your Email:</label>
                      <input
                        id="form-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. varun@gmail.com"
                        className="p-3 bg-neutral-950 border border-white/5 rounded text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent transition"
                      />
                    </div>
                  </div>

                  {/* MESSAGE BODY */}
                  <div className="flex flex-col gap-1 text-left relative">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Your Message:</label>
                    <textarea
                      id="form-payload"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your questions or group booking details here..."
                      className="p-3 bg-neutral-950 border border-white/5 rounded text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent transition resize-none"
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    id="form-submit-btn"
                    type="submit"
                    className="w-full cursor-pointer py-3.5 bg-accent hover:bg-accent/85 text-white font-display text-xs font-bold tracking-widest uppercase rounded shadow-accent"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT: BLUEPRINT GEOMETRIC CYBER MAP FRAME (5 COLS) */}
          <div className="lg:col-span-5 flex flex-col items-stretch" id="teralink-map-frame-hud">
            <div className="cyber-glass p-1.5 rounded-lg border border-white/5 flex-grow flex flex-col relative overflow-hidden min-h-[400px]">
              
              {/* Retro HUD overlay details */}
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-1 text-left">
                <span className="font-mono text-[10px] text-accent tracking-widest font-black uppercase">
                  📡 KHARGHAR CAFE LOCATION
                </span>
                <span className="font-mono text-[8px] text-neutral-500">
                  Sector 7, Kharghar • Opposite Sai Mandir
                </span>
              </div>

              {/* COORDINATE COMPASS OVERLAY */}
              <div className="absolute bottom-4 right-4 z-20 p-2 rounded bg-neutral-950/90 border border-white/10 text-right">
                <span className="font-mono text-[9px] text-white block">19.0356° N</span>
                <span className="font-mono text-[9px] text-white block">73.0656° E</span>
              </div>

              {/* VECTOR blue-print map canvas layout */}
              <div className="relative w-full flex-grow bg-[#050811] flex flex-col items-center justify-center border border-white/10 rounded overflow-hidden">
                <img
                  src="/src/assets/images/kharghar_neon_map_1779702793169.png"
                  alt="Matrix Gaming Cafe Location in Kharghar Sector 7"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Ping animation indicator over the map */}
                <div className="absolute top-[52%] left-[48%] z-30 group flex flex-col items-center pointer-events-none">
                  {/* Pulsing signal pin */}
                  <span className="relative flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-accent border-2 border-white items-center justify-center shadow-lg">
                      <span className="w-2 h-2 bg-neutral-950 rounded-full" />
                    </span>
                  </span>
                </div>
              </div>

              {/* Teralink mapping attribution info */}
              <div className="p-3 bg-neutral-900 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                <span className="flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-accent" /> MATRIX GAMING CAFE
                </span>
                <span>OPEN EVERYDAY: 10 AM - 1 AM</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
