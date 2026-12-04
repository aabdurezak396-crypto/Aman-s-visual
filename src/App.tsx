import React, { useEffect, useState } from 'react';
import { Phone, Mail, UserPlus, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PROFILE_CONFIG,
  ProfileConfig,
  SocialLinkItem,
  SocialPlatformId,
  resolveEmailHref,
  resolvePhoneHref,
  resolveSocialUrl,
} from './config/profileConfig';
import { SocialBrandIcon, VerifiedBadgeIcon } from './components/Icons';
import { AvLogo } from './components/AvLogo';
import { LinkConfigModal } from './components/LinkConfigModal';
import { downloadVCard } from './utils/vcard';
import { useHoverTapGlow } from './hooks/useHoverTapGlow';

const STORAGE_KEY = 'amans_visual_profile_links_v1';

function loadSavedConfig(): ProfileConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return PROFILE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<{
      phone: string;
      email: string;
      socials: Partial<Record<SocialPlatformId, string>>;
    }>;

    return {
      ...PROFILE_CONFIG,
      contact: {
        ...PROFILE_CONFIG.contact,
        phone: typeof parsed.phone === 'string' ? parsed.phone : PROFILE_CONFIG.contact.phone,
        email: typeof parsed.email === 'string' ? parsed.email : PROFILE_CONFIG.contact.email,
      },
      socials: PROFILE_CONFIG.socials.map((item) => ({
        ...item,
        value:
          parsed.socials && typeof parsed.socials[item.id] === 'string'
            ? (parsed.socials[item.id] as string)
            : item.value,
      })),
    };
  } catch {
    return PROFILE_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<ProfileConfig>(() => loadSavedConfig());
  const [modalOpen, setModalOpen] = useState(false);
  const [focusField, setFocusField] = useState<'phone' | 'email' | SocialPlatformId | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState(false);

  const picGlow = useHoverTapGlow();
  const badgeGlow = useHoverTapGlow();
  const brandGlow = useHoverTapGlow();
  const verifyGlow = useHoverTapGlow();
  const subtitleGlow = useHoverTapGlow();
  const serviceGlow0 = useHoverTapGlow();
  const serviceGlow1 = useHoverTapGlow();
  const serviceGlow2 = useHoverTapGlow();
  const serviceGlows = [serviceGlow0, serviceGlow1, serviceGlow2];

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleSaveConfig = (updated: ProfileConfig) => {
    setConfig(updated);
    try {
      const socialsMap = {} as Record<SocialPlatformId, string>;
      updated.socials.forEach((s) => {
        socialsMap[s.id] = s.value;
      });
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          phone: updated.contact.phone,
          email: updated.contact.email,
          socials: socialsMap,
        })
      );
      setToastMessage('Links saved');
    } catch {
      setToastMessage('Links updated for this session');
    }
  };

  const handleResetConfig = () => {
    setConfig(PROFILE_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setToastMessage('Links reset to configuration defaults');
  };

  const openEditorFor = (field: 'phone' | 'email' | SocialPlatformId | null) => {
    setFocusField(field);
    setModalOpen(true);
  };

  const handleCallClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = resolvePhoneHref(config.contact.phone);
    if (!href) {
      e.preventDefault();
      openEditorFor('phone');
    }
  };

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = resolveEmailHref(config.contact.email);
    if (!href) {
      e.preventDefault();
      openEditorFor('email');
    }
  };

  const handleSaveContact = () => {
    downloadVCard(config);
    setToastMessage('Contact card (.vcf) downloaded');
  };

  const handleSocialClick = (e: React.MouseEvent<HTMLAnchorElement>, item: SocialLinkItem) => {
    const resolved = resolveSocialUrl(item.id, item.value);
    if (!resolved) {
      e.preventDefault();
      openEditorFor(item.id);
    }
  };

  const phoneHref = resolvePhoneHref(config.contact.phone);
  const emailHref = resolveEmailHref(config.contact.email);

  return (
    <div className="relative min-h-screen w-full bg-[#070D19] text-white flex flex-col items-center justify-center overflow-hidden">
      {/* Ambient Background Layers & Soft Glowing Geometric Decorative Shapes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {/* Top radial electric blue glow */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[560px] rounded-full opacity-90"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(37, 137, 255, 0.24) 0%, rgba(29, 78, 216, 0.12) 38%, rgba(7, 13, 25, 0) 72%)',
          }}
        />
        {/* Upper-left subtle cyan/blue radial bloom */}
        <div
          className="absolute top-[18%] -left-40 w-[520px] h-[520px] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, rgba(30, 64, 175, 0.06) 45%, rgba(7, 13, 25, 0) 72%)',
          }}
        />
        {/* Bottom-right deep sapphire bloom */}
        <div
          className="absolute -bottom-44 -right-32 w-[620px] h-[620px] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.18) 0%, rgba(14, 165, 233, 0.06) 48%, rgba(7, 13, 25, 0) 74%)',
          }}
        />

        {/* Soft glowing geometric decorative shapes */}
        <svg
          className="absolute inset-0 w-full h-full opacity-70"
          viewBox="0 0 1440 1024"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="geoGlow1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ringStroke1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#2589FF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Subtle orbital rings behind top profile */}
          <circle cx="720" cy="210" r="240" stroke="url(#ringStroke1)" strokeWidth="1" />
          <circle cx="720" cy="210" r="365" stroke="url(#ringStroke1)" strokeWidth="0.75" strokeDasharray="6 10" />

          {/* Soft glowing rounded diamond shapes */}
          <rect
            x="235"
            y="185"
            width="160"
            height="160"
            rx="34"
            transform="rotate(28 315 265)"
            fill="url(#diamondGrad)"
            stroke="#38BDF8"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <rect
            x="1055"
            y="380"
            width="190"
            height="190"
            rx="40"
            transform="rotate(-22 1150 475)"
            fill="url(#diamondGrad)"
            stroke="#2589FF"
            strokeOpacity="0.15"
            strokeWidth="1"
          />
          <rect
            x="190"
            y="670"
            width="140"
            height="140"
            rx="30"
            transform="rotate(42 260 740)"
            fill="url(#diamondGrad)"
            stroke="#38BDF8"
            strokeOpacity="0.12"
            strokeWidth="1"
          />

          {/* Glowing subtle hexagon accent */}
          <polygon
            points="1160,145 1215,177 1215,241 1160,273 1105,241 1105,177"
            fill="url(#geoGlow1)"
            stroke="#38BDF8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Main Mobile-First Centered Column */}
      <main className="relative z-10 w-full max-w-[436px] mx-auto px-5 py-10 sm:py-12 flex flex-col items-center">
        {/* Profile Avatar with Electric Blue Border & Subtle Outer Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <div className="relative">
            {/* Soft blue ambient halo behind avatar (spreads & pulses on hover/tap) */}
            <motion.div
              aria-hidden="true"
              animate={
                picGlow.isActive
                  ? {
                      opacity: [0.65, 1, 0.65],
                      scale: [1.06, 1.24, 1.06],
                    }
                  : {
                      opacity: 0.65,
                      scale: 1,
                    }
              }
              transition={
                picGlow.isActive
                  ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }
              className="absolute -inset-3 rounded-full blur-xl pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(57, 143, 255, 0.55) 0%, rgba(57, 143, 255, 0.22) 55%, transparent 100%)',
              }}
            />

            {/* Subtle pulsing outer circular ring on hover/tap */}
            <motion.span
              aria-hidden="true"
              animate={
                picGlow.isActive
                  ? { opacity: [0.65, 0, 0.65], scale: [1, 1.13, 1] }
                  : { opacity: 0, scale: 1 }
              }
              transition={
                picGlow.isActive
                  ? { duration: 1.6, repeat: Infinity, ease: 'easeOut' }
                  : { duration: 0.25 }
              }
              className="pointer-events-none absolute inset-0 rounded-full border border-[#398FFF]"
            />

            {/* Electric blue outer ring (interactive hover/tap) */}
            <motion.div
              {...picGlow.handlers}
              tabIndex={0}
              role="img"
              aria-label={`${config.brandName} profile photo`}
              animate={{
                scale: picGlow.isActive ? 1.04 : 1,
                boxShadow: picGlow.isActive
                  ? '0 0 38px rgba(57,143,255,0.68), 0 0 18px rgba(57,143,255,0.45)'
                  : '0 0 28px rgba(37,137,255,0.52), 0 0 10px rgba(56,189,248,0.4)',
              }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-[3px] rounded-full bg-gradient-to-b from-[#60A5FA] via-[#398FFF] to-[#0EA5E9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] touch-manipulation"
            >
              <div className="w-[118px] h-[118px] sm:w-[126px] sm:h-[126px] rounded-full overflow-hidden bg-[#0B1528] ring-[3px] ring-[#070D19]">
                {!avatarError ? (
                  <img
                    src={config.avatarUrl}
                    alt={`${config.brandName} profile`}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full object-cover select-none"
                    style={{
                      transform: 'scale(1.28) translate(-3%, -1%)',
                      transformOrigin: '50% 50%',
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#132952] to-[#09142B] text-2xl font-extrabold tracking-wider text-[#60A5FA]">
                    AV
                  </div>
                )}
              </div>
            </motion.div>

            {/* Interactive AV Logo positioned beside the circular profile photo on the right */}
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3.5 sm:ml-4 z-20">
              <AvLogo
                src="/assets/aistudio/IMG_20260710_072153_447_042ce489.jpg"
                brandName={config.brandName}
              />
            </div>
          </div>

          {/* Small Pill Badge Tucked Under Profile (interactive hover/tap) */}
          <motion.div
            {...badgeGlow.handlers}
            tabIndex={0}
            animate={
              badgeGlow.isActive
                ? {
                    scale: 1.07,
                    borderColor: 'rgba(57, 143, 255, 0.98)',
                    boxShadow:
                      '0 4px 20px rgba(0,0,0,0.55), 0 0 24px rgba(57,143,255,0.6), inset 0 1px 0 rgba(255,255,255,0.22)',
                  }
                : {
                    scale: 1,
                    borderColor: 'rgba(57, 143, 255, 0.6)',
                    boxShadow:
                      '0 4px 16px rgba(0,0,0,0.5), 0 0 16px rgba(57,143,255,0.28), inset 0 1px 0 rgba(255,255,255,0.1)',
                  }
            }
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="-mt-3 relative z-10 inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-[#0A162D]/95 border backdrop-blur-md cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] touch-manipulation"
          >
            {/* Subtle pulsing ring around pill when active */}
            <motion.span
              aria-hidden="true"
              animate={
                badgeGlow.isActive
                  ? { opacity: [0.65, 0, 0.65], scale: [1, 1.14, 1] }
                  : { opacity: 0, scale: 1 }
              }
              transition={
                badgeGlow.isActive
                  ? { duration: 1.5, repeat: Infinity, ease: 'easeOut' }
                  : { duration: 0.22 }
              }
              className="pointer-events-none absolute inset-0 rounded-full border border-[#398FFF]"
            />
            <span
              className={`relative z-10 text-[10px] font-bold tracking-[0.18em] uppercase leading-none transition-colors duration-200 ${
                badgeGlow.isActive ? 'text-white' : 'text-[#7CC4FF]'
              }`}
            >
              {config.badge}
            </span>
          </motion.div>
        </motion.div>

        {/* Brand Identity Typography */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-center flex flex-col items-center"
        >
          <div className="inline-flex items-center justify-center gap-2">
            {/* AMAN'S VISUAL heading (interactive hover/tap) */}
            <motion.h1
              {...brandGlow.handlers}
              tabIndex={0}
              animate={{
                scale: brandGlow.isActive ? 1.03 : 1,
                textShadow: brandGlow.isActive
                  ? '0 0 22px rgba(57,143,255,0.65), 0 0 8px rgba(255,255,255,0.35)'
                  : '0 0 0px rgba(57,143,255,0)',
              }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="text-[28px] sm:text-[32px] font-extrabold tracking-[0.04em] text-white uppercase leading-tight cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] rounded-lg px-1 touch-manipulation"
            >
              {config.brandName}
            </motion.h1>

            {/* Verify Badge (interactive hover/tap) */}
            {config.verified && (
              <motion.span
                {...verifyGlow.handlers}
                tabIndex={0}
                role="img"
                aria-label="Verified badge"
                animate={
                  verifyGlow.isActive || brandGlow.isActive
                    ? {
                        scale: verifyGlow.isActive ? [1.14, 1.22, 1.14] : 1.08,
                        filter:
                          'drop-shadow(0 0 16px rgba(57,143,255,0.95)) drop-shadow(0 0 6px rgba(255,255,255,0.45))',
                      }
                    : {
                        scale: 1,
                        filter: 'drop-shadow(0 0 10px rgba(37,137,255,0.6))',
                      }
                }
                transition={
                  verifyGlow.isActive
                    ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.26, ease: [0.16, 1, 0.3, 1] }
                }
                className="relative inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] rounded-full touch-manipulation"
              >
                <VerifiedBadgeIcon className="w-[22px] h-[22px] sm:w-6 sm:h-6" />
              </motion.span>
            )}
          </div>

          {/* CREATIVE DIGITAL IDENTITY subtitle (interactive hover/tap) */}
          <motion.p
            {...subtitleGlow.handlers}
            tabIndex={0}
            animate={{
              scale: subtitleGlow.isActive ? 1.04 : 1,
              color: subtitleGlow.isActive ? '#FFFFFF' : '#60A5FA',
              textShadow: subtitleGlow.isActive
                ? '0 0 18px rgba(57,143,255,0.75), 0 0 6px rgba(57,143,255,0.45)'
                : '0 0 0px rgba(57,143,255,0)',
            }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1.5 text-[12px] sm:text-[13px] font-bold tracking-[0.22em] uppercase cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] rounded px-1.5 py-0.5 touch-manipulation"
          >
            {config.subtitle}
          </motion.p>

          {/* GRAPHIC DESIGN • VIDEO EDITING • DIGITAL MARKETING (interactive hover/tap) */}
          <p className="mt-2.5 text-[11px] sm:text-[11.5px] font-medium tracking-[0.09em] text-slate-300/80 uppercase leading-relaxed max-w-[360px] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
            {config.description.split('•').map((part, idx, arr) => {
              const label = part.trim();
              const glow = serviceGlows[idx % serviceGlows.length];
              return (
                <React.Fragment key={label}>
                  <motion.span
                    {...glow.handlers}
                    tabIndex={0}
                    animate={{
                      scale: glow.isActive ? 1.06 : 1,
                      color: glow.isActive ? '#FFFFFF' : 'rgba(203, 213, 225, 0.82)',
                      textShadow: glow.isActive
                        ? '0 0 16px rgba(57,143,255,0.85), 0 0 6px rgba(57,143,255,0.5)'
                        : '0 0 0px rgba(57,143,255,0)',
                      borderColor: glow.isActive
                        ? 'rgba(57, 143, 255, 0.7)'
                        : 'rgba(57, 143, 255, 0)',
                      backgroundColor: glow.isActive
                        ? 'rgba(57, 143, 255, 0.14)'
                        : 'rgba(57, 143, 255, 0)',
                    }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block rounded-md border px-1.5 py-0.5 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] touch-manipulation"
                  >
                    {label}
                  </motion.span>
                  {idx < arr.length - 1 && (
                    <span aria-hidden="true" className="text-[#398FFF]/80">
                      •
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </p>
        </motion.section>

        {/* Primary Action Buttons: Call + Email (Side-by-Side) and Save Contact (Full Width) */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-7 space-y-3"
          aria-label="Primary Contact Actions"
        >
          <div className="grid grid-cols-2 gap-3 w-full">
            <a
              href={phoneHref || '#configure-phone'}
              onClick={handleCallClick}
              className="glass-card-btn group h-[58px] px-4 rounded-2xl flex items-center justify-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span className="glass-icon-box w-9 h-9 rounded-xl flex items-center justify-center text-[#7CC4FF] shrink-0">
                <Phone className="w-[18px] h-[18px]" strokeWidth={2.1} />
              </span>
              <span className="text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap">
                Call
              </span>
            </a>

            <a
              href={emailHref || '#configure-email'}
              onClick={handleEmailClick}
              className="glass-card-btn group h-[58px] px-4 rounded-2xl flex items-center justify-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span className="glass-icon-box w-9 h-9 rounded-xl flex items-center justify-center text-[#7CC4FF] shrink-0">
                <Mail className="w-[18px] h-[18px]" strokeWidth={2.1} />
              </span>
              <span className="text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap">
                Email
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleSaveContact}
            className="glass-primary-btn group w-full h-[58px] px-5 rounded-2xl flex items-center justify-center gap-3 text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <span className="glass-icon-box w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0">
              <UserPlus className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </span>
            <span className="text-[15px] font-bold tracking-[0.02em] whitespace-nowrap">
              Save Contact
            </span>
          </button>
        </motion.section>

        {/* Social Links Stack (Exact Order: WhatsApp, Instagram, TikTok, Telegram, Portfolio Website) */}
        <motion.nav
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-5 space-y-3"
          aria-label="Social and Portfolio Links"
        >
          {config.socials.map((item) => {
            const href = resolveSocialUrl(item.id, item.value);
            return (
              <a
                key={item.id}
                href={href || `#configure-${item.id}`}
                target={href ? '_blank' : undefined}
                rel={href ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, item)}
                className="glass-card-btn group w-full h-[62px] px-3.5 rounded-2xl flex items-center justify-between gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="glass-icon-box w-10 h-10 rounded-xl flex items-center justify-center text-[#7CC4FF] group-hover:text-white shrink-0">
                    <SocialBrandIcon id={item.id} className="w-[20px] h-[20px]" />
                  </span>
                  <span className="text-[15px] font-semibold tracking-[0.01em] text-white truncate">
                    {item.label}
                  </span>
                </div>

                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-[#7CC4FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0">
                  <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={2} />
                </span>
              </a>
            );
          })}
        </motion.nav>

        {/* Minimal Editorial Footer */}
        <footer className="mt-12 sm:mt-14 pb-2 flex flex-col items-center text-center">
          <p className="text-[11px] sm:text-[11.5px] font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase leading-relaxed">
            ONE TAP. YOUR ENTIRE DIGITAL WORLD.
          </p>
          <p className="mt-2 text-[10px] sm:text-[10.5px] font-medium tracking-[0.24em] text-[#AAB7C9] uppercase leading-relaxed">
            AMAN ABDUREZAK
          </p>
        </footer>
      </main>

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#0E1E3B]/95 border border-[#38BDF8]/40 shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(37,137,255,0.3)] backdrop-blur-md flex items-center gap-2 text-xs font-semibold text-white whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Centralized Link Configuration Modal */}
      <LinkConfigModal
        isOpen={modalOpen}
        focusField={focusField}
        config={config}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}
