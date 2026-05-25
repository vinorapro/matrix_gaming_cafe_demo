import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Check, AlertCircle, QrCode, Smartphone, MessageSquare, 
  CheckCircle2, Loader2, ArrowRight, ShieldCheck, Mail, Phone, MapPin 
} from 'lucide-react';

interface PaymentDetails {
  date: string;
  slot: string;
  controllers: number;
  duration: number;
  type: string;
  totalPrice: number;
}

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  details: PaymentDetails | null;
}

type StepType = 'method-select' | 'online-flow' | 'verifying' | 'success';

export default function PaymentModal({ isOpen, onClose, details }: PaymentModalProps) {
  if (!isOpen || !details) return null;

  const [method, setMethod] = useState<'online' | 'cash'>('online');
  const [currentStep, setCurrentStep] = useState<StepType>('method-select');
  const [bookingId, setBookingId] = useState('');
  const [showWhatsAppAlert, setShowWhatsAppAlert] = useState(false);
  const [showSMSAlert, setShowSMSAlert] = useState(false);

  // Generate dynamic Booking ID once per launch
  useEffect(() => {
    const randomHex = Math.floor(10000 + Math.random() * 90000);
    setBookingId(`MX-${randomHex}`);
  }, [details]);

  // Simulate payment process
  const proceedToPay = () => {
    if (method === 'cash') {
      setCurrentStep('verifying');
      setTimeout(() => {
        setCurrentStep('success');
      }, 1800);
    } else {
      setCurrentStep('online-flow');
    }
  };

  const simulateOnlineReceipt = () => {
    setCurrentStep('verifying');
    setTimeout(() => {
      setCurrentStep('success');
    }, 2200);
  };

  // Trigger animations after confirmation success
  useEffect(() => {
    if (currentStep === 'success') {
      // Staggered slide in for mobile messages
      const waTimer = setTimeout(() => {
        setShowWhatsAppAlert(true);
      }, 800);

      const smsTimer = setTimeout(() => {
        setShowSMSAlert(true);
      }, 1800);

      return () => {
        clearTimeout(waTimer);
        clearTimeout(smsTimer);
      };
    } else {
      setShowWhatsAppAlert(false);
      setShowSMSAlert(false);
    }
  }, [currentStep]);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          id="payment-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-950/90 backdrop-blur-md"
        />

        {/* Floating Message Popups simulating device push alerts */}
        <div className="fixed top-6 right-6 z-55 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
          {/* WhatsApp Alert */}
          <AnimatePresence>
            {showWhatsAppAlert && (
              <motion.div
                id="whatsapp-mock-alert"
                initial={{ opacity: 0, x: 50, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ type: 'spring', damping: 15 }}
                className="bg-neutral-900 border-l-4 border-emerald-500 p-4 rounded-r shadow-2xl glassmorphism border-t border-r border-b border-white/5 pointer-events-auto"
              >
                <div className="flex gap-3">
                  <div className="p-1 px-1.5 rounded-full bg-emerald-500/15 h-8 w-8 flex items-center justify-center text-emerald-400">
                    <MessageSquare className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center gap-4">
                      <span className="font-display font-medium text-xs text-white uppercase tracking-wider">WhatsApp Delivery</span>
                      <span className="font-mono text-[9px] text-[#22c55e]">JUST NOW</span>
                    </div>
                    <p className="font-sans text-[11px] text-neutral-300 mt-1 leading-normal">
                      🟢 **Matrix Gaming Cafe Office**: Booking ID: **{bookingId}** verified! Ready for **{details.type}** on **{details.date.split(',')[0]}** at **{details.slot}**. See you soon, player!
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SMS Sent Alert */}
          <AnimatePresence>
            {showSMSAlert && (
              <motion.div
                id="sms-mock-alert"
                initial={{ opacity: 0, x: 50, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ type: 'spring', damping: 15 }}
                className="bg-neutral-900 border-l-4 border-sky-500 p-4 rounded-r shadow-2xl glassmorphism border-t border-r border-b border-white/5 pointer-events-auto"
              >
                <div className="flex gap-3">
                  <div className="p-1 px-1.5 rounded-full bg-sky-500/15 h-8 w-8 flex items-center justify-center text-sky-400">
                    <Smartphone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center gap-4">
                      <span className="font-display font-medium text-xs text-white uppercase tracking-wider">SMS Confirmation</span>
                      <span className="font-mono text-[9px] text-sky-400">JUST NOW</span>
                    </div>
                    <p className="font-sans text-[11px] text-neutral-300 mt-1 leading-normal">
                      💬 **HP-MATRIX**: ₹{details.totalPrice} received. Your PS5 station slot is confirmed. Booking token: **{bookingId}**. Directions: Navrang Rd, Kharghar.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* MAIN TERMINAL CONTAINER CARD */}
        <motion.div
          id="payment-modal-card"
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-lg rounded-2xl cyber-glass border border-white/10 p-6 sm:p-8 text-left z-10 my-8 overflow-hidden shadow-2xl text-white"
        >
          {/* Laser beam glowing strip */}
          <div 
            className="absolute top-0 inset-x-0 h-1 transition-all duration-300 bg-accent animate-pulse"
          />

          {/* CLOSE TRIGGER */}
          <button
            id="close-payment-modal"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded bg-neutral-900 border border-white/10 hover:border-accent text-neutral-400 hover:text-white transition duration-200"
          >
            <X className="w-4.5 h-4.5" />
          </button>

          {/* CONTROLLING THE RENDER PATH */}
          {currentStep === 'method-select' && (
            <div id="payment-step-methods">
              <h3 className="font-display font-black text-2xl uppercase tracking-widest text-white mb-1">
                CHOOSE PAYMENT METHOD
              </h3>
              <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest mb-6 border-b border-white/5 pb-3">
                SELECT HOW YOU WANT TO PAY
              </p>

              {/* Booking specifications overview */}
              <div className="p-4 bg-neutral-900/60 rounded border border-white/5 mb-6">
                <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 block">YOUR BOOKING DETAILS</span>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 mt-2 font-sans text-xs">
                  <div>
                    <span className="text-neutral-400">Play Mode:</span>
                    <span className="font-semibold text-white block truncate">{details.type}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400">Selected Time Slot:</span>
                    <span className="font-semibold text-white block">{details.slot}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400">Booking Date:</span>
                    <span className="font-semibold text-white block text-accent">{details.date.split(',')[0]}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400">Total Price:</span>
                    <span className="font-display font-bold text-sm block text-[#22c55e]">₹{details.totalPrice}</span>
                  </div>
                </div>
              </div>

              {/* PAYMENT OPTION PICKERS */}
              <div className="flex flex-col gap-3 mb-8">
                {/* Method Online UPI */}
                <button
                  id="pay-method-online"
                  onClick={() => setMethod('online')}
                  className={`flex items-start gap-4 p-4 rounded border text-left cursor-pointer transition duration-300 ${
                    method === 'online'
                      ? 'border-accent bg-accent/5'
                      : 'border-white/5 bg-neutral-950/60 hover:bg-neutral-900/40'
                  }`}
                >
                  <div className={`p-2 rounded bg-neutral-900 border ${method === 'online' ? 'border-accent text-accent' : 'border-neutral-800 text-neutral-500'}`}>
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-display font-bold text-sm text-white block">ONLINE PAYMENT (Instant UPI Scan)</span>
                    <span className="font-sans text-xs text-neutral-400 leading-normal block mt-0.5">
                      Pay instantly using GPay, PhonePe, Paytm, or BHIM. Get direct confirmation on your mobile phone upon completion.
                    </span>
                  </div>
                </button>

                {/* Method Cash on Delivery */}
                <button
                  id="pay-method-cash"
                  onClick={() => setMethod('cash')}
                  className={`flex items-start gap-4 p-4 rounded border text-left cursor-pointer transition duration-300 ${
                    method === 'cash'
                      ? 'border-accent bg-accent/5'
                      : 'border-white/5 bg-neutral-950/60 hover:bg-neutral-900/40'
                  }`}
                >
                  <div className={`p-2 rounded bg-neutral-900 border ${method === 'cash' ? 'border-accent text-accent' : 'border-neutral-800 text-neutral-500'}`}>
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-display font-bold text-sm text-white block">PAY AT COUNTER (Cash / GPay at Cafe)</span>
                    <span className="font-sans text-xs text-neutral-400 leading-normal block mt-0.5">
                      Reserve your slot now and pay when you arrive. We accept Cash, Card, UPI, and Google Pay at our Kharghar desk.
                    </span>
                  </div>
                </button>
              </div>

              {/* ACTION TRIGGER BUTTON */}
              <button
                id="payment-proceed-btn"
                onClick={proceedToPay}
                className="w-full py-4 bg-accent hover:bg-accent/85 text-white font-display text-xs font-black tracking-widest uppercase rounded shadow-accent transition duration-300"
              >
                PROCEED TO BOOKING
              </button>
            </div>
          )}

          {currentStep === 'online-flow' && (
            <div className="flex flex-col items-center text-center" id="payment-step-upi-scan">
              <h3 className="font-display font-black text-2xl uppercase tracking-widest text-white mb-1">
                UPI SCANNER
              </h3>
              <p className="font-mono text-[9px] text-[#22c55e] uppercase tracking-widest mb-6">
                SCAN THIS QR CODE TO PAY
              </p>

              {/* SCANNER GRID GRAPHIC */}
              <div className="relative p-4 rounded-xl bg-white/5 border border-white/10 shadow-inner flex flex-col justify-center items-center mb-6">
                
                {/* Simulated laser line animations */}
                <div className="absolute top-4 inset-x-4 h-0.5 bg-accent/80 shadow-accent animate-[bounce_2s_infinite] pointer-events-none" />

                {/* Fake matrix QR Illustration */}
                <div className="w-48 h-48 bg-neutral-950 p-3 rounded-lg border border-accent/40 flex items-center justify-center relative">
                  <svg className="w-full h-full text-white" viewBox="0 0 100 100" fill="currentColor">
                    {/* Concentric high tech squares illustrating custom cyberpunk qr */}
                    <rect x="5" y="5" width="25" height="25" fill="none" stroke="var(--accent-hex)" strokeWidth="4" />
                    <rect x="11" y="11" width="13" height="13" fill="var(--accent-hex)" />
                    
                    <rect x="70" y="5" width="25" height="25" fill="none" stroke="var(--accent-hex)" strokeWidth="4" />
                    <rect x="76" y="11" width="13" height="13" fill="var(--accent-hex)" />

                    <rect x="5" y="70" width="25" height="25" fill="none" stroke="var(--accent-hex)" strokeWidth="4" />
                    <rect x="11" y="76" width="13" height="13" fill="var(--accent-hex)" />

                    {/* Various decorative mock bits */}
                    <rect x="40" y="10" width="6" height="6" fill="currentColor" />
                    <rect x="50" y="5" width="12" height="6" fill="var(--accent-hex)" />
                    <rect x="45" y="25" width="15" height="8" fill="currentColor" />
                    <rect x="40" y="40" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" />
                    <rect x="45" y="45" width="6" height="6" fill="var(--accent-hex)" />

                    <rect x="70" y="40" width="8" height="20" fill="currentColor" />
                    <rect x="85" y="45" width="10" height="6" fill="currentColor" />
                    
                    <rect x="10" y="40" width="15" height="6" fill="currentColor" />
                    <rect x="15" y="50" width="6" height="10" fill="var(--accent-hex)" />

                    <rect x="70" y="70" width="15" height="15" fill="currentColor" />
                    <rect x="90" y="80" width="6" height="12" fill="var(--accent-hex)" />
                    <rect x="45" y="75" width="18" height="15" fill="currentColor" />
                  </svg>
                  <div className="absolute inset-0 bg-accent/5 pointer-events-none" />
                </div>

                {/* Display billing values */}
                <div className="font-mono text-xs text-white max-w-sm mt-1">
                  MATRIXCAFE@UPI • ₹{details.totalPrice}
                </div>
              </div>

              <div className="flex flex-col items-center gap-1 max-w-sm text-neutral-400 text-xs mb-8">
                <span className="flex items-center gap-1.5 text-neutral-300 font-bold">
                  <ShieldCheck className="w-4 h-4 text-[#22c55e]" /> SECURE UPI NETWORK ACTIVE
                </span>
                <span>Open GPay, PhonePe, Paytm, or any UPI app on your phone and scan the code to authorize payment.</span>
              </div>

              {/* ACTION: Simulate successful scanning manually */}
              <div className="flex gap-3 w-full">
                <button
                  id="cancel-scan-back"
                  onClick={() => setCurrentStep('method-select')}
                  className="flex-1 py-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white font-display text-[10px] uppercase font-bold tracking-widest border border-white/5 rounded"
                >
                  CHANGE METHOD
                </button>
                <button
                  id="simulate-confirm-pay"
                  onClick={simulateOnlineReceipt}
                  className="flex-1 py-3 bg-accent hover:bg-accent/80 text-white font-display text-[10px] uppercase font-black tracking-widest rounded shadow-accent"
                >
                  I HAVE COMPLETED PAYMENT
                </button>
              </div>
            </div>
          )}

          {currentStep === 'verifying' && (
            <div className="py-12 flex flex-col items-center text-center justify-center" id="payment-step-verifying">
              <Loader2 className="w-16 h-16 text-accent animate-spin mb-6" />
              <h4 className="font-display font-black text-xl text-white uppercase tracking-widest mb-2 animate-pulse">
                VERIFYING PAYMENT STATUS
              </h4>
              <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest max-w-xs leading-relaxed">
                Checking your payment status. Confirming booking ID {bookingId} with the cafe counter...
              </p>
            </div>
          )}

          {currentStep === 'success' && (
            <div className="flex flex-col items-center text-center py-4" id="payment-step-success">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/40 rounded-full text-emerald-400 mb-6 shadow-[0_0_20px_rgba(34,197,94,0.3)] animate-bounce">
                <Check className="w-12 h-12" />
              </div>

              <h3 className="font-display font-black text-3xl uppercase tracking-widest text-[#22c55e] mb-1">
                BOOKING CONFIRMED!
              </h3>
              <span className="font-mono text-[11px] text-white bg-neutral-900 border border-white/10 p-1.5 px-3 rounded uppercase font-bold tracking-widest">
                BOOKING TOKEN: {bookingId}
              </span>

              <p className="font-sans text-xs text-neutral-300 max-w-sm mt-4 leading-normal">
                Your reservation at <span className="text-white font-bold">Matrix Gaming Cafe</span> was successfull! Confirmation details have been sent to your phone.
              </p>

              {/* Full receipt grid */}
              <div className="w-full max-w-md bg-neutral-950/80 rounded-lg p-4 border border-white/5 my-6 text-left font-mono text-xs text-neutral-400 flex flex-col gap-2">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>PLAY MODE:</span>
                  <span className="text-white font-bold uppercase">{details.type}</span>
                </div>
                <div className="flex justify-between">
                  <span>BOOKING DATE:</span>
                  <span className="text-white">{details.date.split(',')[0]}</span>
                </div>
                <div className="flex justify-between">
                  <span>SELECTED TIME:</span>
                  <span className="text-emerald-400 font-bold">{details.slot}</span>
                </div>
                <div className="flex justify-between">
                  <span>CONTROLLERS:</span>
                  <span className="text-white">{details.controllers} Controllers Allocated</span>
                </div>
                <div className="flex justify-between">
                  <span>GAMING HOURS:</span>
                  <span className="text-white">{details.duration} Hours</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-2 font-display text-sm font-black text-white">
                  <span>TOTAL AMOUNT:</span>
                  <span className="text-[#22c55e]">₹{details.totalPrice}</span>
                </div>
              </div>

              {/* Cafe visual directions brief */}
              <div className="flex gap-2.5 items-start p-3 bg-neutral-900/60 rounded border border-white/5 text-left text-[11px] font-sans text-neutral-400 leading-normal max-w-md">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Matrix Gaming Cafe Location</span>
                  Shop no. 9, Patel Heritage, Sector 7, Kharghar. Phone: +91 97697 16349
                </div>
              </div>

              {/* Finish confirmation button */}
              <button
                id="success-finish-btn"
                onClick={onClose}
                className="w-full max-w-md mt-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-display text-xs font-bold tracking-widest uppercase rounded shadow-[0_0_15px_rgba(16,185,129,0.3)] duration-200"
              >
                DONE • BACK TO HOME
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
