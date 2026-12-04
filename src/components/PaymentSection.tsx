import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, ChevronDown, Copy, Check } from 'lucide-react';
import { PAYMENT_METHODS, PaymentMethodId } from '../config/profileConfig';

const AwashBankLogo: React.FC = () => (
  <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.35)] shrink-0">
    <svg viewBox="0 0 64 64" className="w-full h-full" aria-label="Awash Bank official logo">
      <defs>
        <clipPath id="awashSphere">
          <circle cx="32" cy="32" r="27" />
        </clipPath>
      </defs>
      <g clipPath="url(#awashSphere)">
        {/* Top orange sky */}
        <path d="M0 0h64v38C45 43 22 43 0 38Z" fill="#F48E35" />
        {/* White upper curved arc stripes */}
        <path
          d="M17 2c5 11 19 16 42 10v5.5C35 23 19 17 11 2Z"
          fill="#FFFFFF"
        />
        <path
          d="M2 20c15 8 34 8 60-2v5.5C36 33 16 33 2 25.5Z"
          fill="#FFFFFF"
        />
        {/* Bottom navy blue river waves */}
        <path
          d="M2 39c16 4 31 1 44-7 6-3.8 11-5.5 18-6v38H0Z"
          fill="#2D398E"
        />
        {/* White flowing lower wave stripe */}
        <path
          d="M2 49c17 3 29-1 40-10 5-4 10-5.5 20-2.5v5C53 39 48 40.5 43 44.5 31 54 18 57 2 54Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  </div>
);

const CbeLogo: React.FC = () => (
  <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.35)] shrink-0">
    <svg viewBox="0 0 64 64" className="w-full h-full" aria-label="Commercial Bank of Ethiopia official logo">
      <defs>
        <linearGradient id="cbeGoldCoin" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#F3D285" />
          <stop offset="50%" stopColor="#D4A04A" />
          <stop offset="100%" stopColor="#9C6820" />
        </linearGradient>
        <linearGradient id="cbeGoldInner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4B865" />
          <stop offset="100%" stopColor="#B88230" />
        </linearGradient>
      </defs>
      {/* Subtle guilloché backdrop loops */}
      <g fill="none" stroke="#B37B32" strokeWidth="0.9" opacity="0.65">
        <ellipse cx="42" cy="18" rx="15" ry="7" transform="rotate(-32 42 18)" />
        <ellipse cx="40" cy="20" rx="13" ry="6" transform="rotate(-28 40 20)" />
        <ellipse cx="18" cy="40" rx="14" ry="7" transform="rotate(-12 18 40)" />
        <ellipse cx="44" cy="44" rx="14" ry="7" transform="rotate(34 44 44)" />
      </g>
      {/* Gold scalloped coin seal */}
      <circle cx="32" cy="32" r="22" fill="url(#cbeGoldCoin)" stroke="#7E5116" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="19.5" fill="none" stroke="#7E5116" strokeWidth="0.9" strokeDasharray="2 1.6" />
      <circle cx="32" cy="32" r="15.2" fill="url(#cbeGoldInner)" stroke="#8F5D1B" strokeWidth="1" />
      {/* Classic CBE interlocking monogram */}
      <path
        d="M36.5 22.5a9.5 9.5 0 1 0 0 19"
        fill="none"
        stroke="#6B4210"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <text
        x="33.5"
        y="36.2"
        textAnchor="middle"
        fill="#6B4210"
        fontSize="13.5"
        fontWeight="800"
        fontFamily="Georgia, serif"
        letterSpacing="-0.5"
      >
        BE
      </text>
    </svg>
  </div>
);

const TelebirrLogo: React.FC = () => (
  <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.35)] shrink-0">
    <svg viewBox="0 0 64 64" className="w-full h-full" aria-label="Telebirr official logo">
      <defs>
        <linearGradient id="teleOfficialBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0080D6" />
          <stop offset="100%" stopColor="#0057A8" />
        </linearGradient>
      </defs>
      {/* Top right curved wing */}
      <path
        d="M31.5 6.5c1.8 0 3 1.3 3 3.2 0 5.5 3.6 9.8 11.2 10.6 1.8.2 3 1.4 3 3s-1.2 2.7-3 2.7H30.5c-1.8 0-2.8-1-2.6-2.8l1.6-13.8c.2-1.8 1-2.9 2-2.9Z"
        fill="url(#teleOfficialBlue)"
        stroke="#004488"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Left curved wing */}
      <path
        d="M5.5 26.5c-1.8 0-2.8 1.1-2.6 2.7.2 1.5 1.3 2.4 2.9 2.7 6.5 1.1 9.5 4.9 9.7 11.5 0 1.8 1.2 2.9 2.7 2.9 1.6 0 2.7-1.1 2.9-2.9l1.3-13.9c.2-1.9-.9-3-2.9-3H5.5Z"
        fill="url(#teleOfficialBlue)"
        stroke="#004488"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Main sweeping Telebirr spiral stroke */}
      <path
        d="M55 29.2H31.5c-2 0-3.2 1.2-3.4 3.2L26 44.5c-1 7.2 3.8 13.5 11.6 14 7.7.5 14.3-4.9 14.7-12.1.4-6.3-4.3-11.2-10.3-11.2-5 0-8.6 3.5-8.4 8 .2 3.6 3 6.2 6.6 6.1"
        fill="none"
        stroke="#004488"
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M55 29.2H31.5c-2 0-3.2 1.2-3.4 3.2L26 44.5c-1 7.2 3.8 13.5 11.6 14 7.7.5 14.3-4.9 14.7-12.1.4-6.3-4.3-11.2-10.3-11.2-5 0-8.6 3.5-8.4 8 .2 3.6 3 6.2 6.6 6.1"
        fill="none"
        stroke="url(#teleOfficialBlue)"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const ProviderLogo: React.FC<{ id: PaymentMethodId }> = ({ id }) => {
  switch (id) {
    case 'telebirr':
      return <TelebirrLogo />;
    case 'cbe':
      return <CbeLogo />;
    case 'awash':
      return <AwashBankLogo />;
  }
};

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const PaymentSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<PaymentMethodId | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: PaymentMethodId, accountNumber: string) => {
    const ok = await copyTextToClipboard(accountNumber);
    if (ok) {
      setCopiedId(id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="w-full mt-3"
      aria-label="Payment Info"
    >
      {/* Full-Width Rounded PAYMENT INFO Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="payment-info-panel"
        className={`glass-card-btn group w-full h-[62px] px-3.5 rounded-2xl flex items-center justify-between gap-3 text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] ${
          isOpen
            ? '!border-[#398FFF]/70 !shadow-[0_12px_30px_-8px_rgba(2,6,23,0.85),0_0_26px_-2px_rgba(57,143,255,0.42)]'
            : ''
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="glass-icon-box w-10 h-10 rounded-xl flex items-center justify-center text-[#7CC4FF] group-hover:text-white shrink-0">
            <Wallet className="w-[20px] h-[20px]" strokeWidth={2} />
          </span>
          <span className="text-[14.5px] sm:text-[15px] font-semibold tracking-[0.04em] text-white uppercase truncate">
            PAYMENT INFO
          </span>
        </div>

        <span
          className={`w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-[#7CC4FF] transition-all duration-300 shrink-0 ${
            isOpen ? 'rotate-180 text-[#398FFF]' : 'rotate-0'
          }`}
        >
          <ChevronDown className="w-[18px] h-[18px]" strokeWidth={2.1} />
        </span>
      </button>

      {/* Smooth Slide-Down Expandable Panel with Subtle Electric-Blue Glow */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="payment-info-panel"
            initial={{ height: 0, opacity: 0, y: -6 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -6 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 p-3 rounded-2xl bg-[#0A152C]/88 border border-[#398FFF]/40 shadow-[0_16px_38px_-10px_rgba(2,6,23,0.9),0_0_28px_-4px_rgba(57,143,255,0.3)] backdrop-blur-xl space-y-2.5">
              {PAYMENT_METHODS.map((method) => {
                const isCopied = copiedId === method.id;
                return (
                  <div
                    key={method.id}
                    className="rounded-xl bg-[#070D19]/85 border border-[#398FFF]/22 hover:border-[#398FFF]/48 p-3.5 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <ProviderLogo id={method.id} />

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[12.5px] sm:text-[13px] font-bold tracking-[0.04em] text-white uppercase leading-snug">
                          {method.providerName}
                        </h3>
                        <p className="text-[11.5px] font-medium text-[#AAB7C9] mt-0.5 truncate">
                          Account Name:{' '}
                          <span className="text-white/95 font-semibold">{method.accountName}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/[0.07] flex items-center justify-between gap-2.5">
                      <div className="min-w-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-[#AAB7C9]">
                          {method.numberLabel}
                        </span>
                        <span className="block text-[14px] sm:text-[15px] font-bold tracking-[0.04em] text-white tabular-nums mt-0.5 select-all">
                          {method.accountNumber}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(method.id, method.accountNumber)}
                        aria-label={`Copy ${method.providerName} ${method.numberLabel}`}
                        className={`min-h-[36px] px-3 rounded-xl border text-[11px] font-bold tracking-[0.06em] uppercase flex items-center gap-1.5 shrink-0 cursor-pointer transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] ${
                          isCopied
                            ? 'bg-[#398FFF]/30 border-[#398FFF] text-white shadow-[0_0_16px_rgba(57,143,255,0.45)]'
                            : 'bg-[#398FFF]/15 hover:bg-[#398FFF]/28 border-[#398FFF]/45 text-[#7CC4FF] hover:text-white'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" strokeWidth={2.1} />
                            <span>COPY</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
