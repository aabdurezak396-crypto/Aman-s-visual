import React from 'react';
import { SocialPlatformId } from '../config/profileConfig';

export const VerifiedBadgeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-label="Verified"
    className={className}
  >
    <path
      d="M12 2L14.65 3.85L17.85 3.6L19.05 6.6L21.85 8.2L21.3 11.4L22.85 14.2L20.6 16.5L20.45 19.7L17.3 20.5L15.3 23.05L12 21.95L8.7 23.05L6.7 20.5L3.55 19.7L3.4 16.5L1.15 14.2L2.7 11.4L2.15 8.2L4.95 6.6L6.15 3.6L9.35 3.85L12 2Z"
      fill="url(#verifiedGrad)"
    />
    <path
      d="M8.75 12.3L10.85 14.4L15.5 9.65"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="verifiedGrad" x1="2" y1="2" x2="22" y2="23" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="1" stopColor="#1D6BFF" />
      </linearGradient>
    </defs>
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.031 2C6.51 2 2.02 6.49 2.02 12.011c0 1.766.462 3.49 1.339 5.012L2 22l5.106-1.339a9.97 9.97 0 0 0 4.925 1.298h.004c5.52 0 10.01-4.49 10.012-10.01C22.047 6.49 17.552 2 12.031 2Zm5.825 14.172c-.244.688-1.425 1.318-1.976 1.396-.501.072-1.148.103-1.855-.121-.428-.136-.978-.318-1.685-.623-2.967-1.281-4.904-4.268-5.052-4.465-.148-.198-1.208-1.608-1.208-3.067 0-1.46.764-2.177 1.036-2.474.272-.296.593-.371.79-.371.198 0 .396.002.569.01.183.009.428-.069.669.512.247.594.84 2.054.914 2.202.074.149.124.322.025.52-.099.198-.149.322-.297.495-.148.173-.312.387-.445.52-.149.148-.304.309-.13.606.173.296.77 1.27 1.653 2.057 1.136 1.013 2.094 1.327 2.391 1.475.297.149.47.124.643-.074.173-.198.742-.866.94-1.163.198-.297.396-.248.668-.149.272.1 1.732.817 2.029.965.296.149.494.223.569.347.074.124.074.718-.17 1.406Z" />
  </svg>
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104Z" />
  </svg>
);

export const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M21.426 3.57a1.19 1.19 0 0 0-1.216-.178L2.79 10.525c-.86.352-.85 1.572.016 1.91l4.41 1.72 1.714 5.363c.23.719 1.156.925 1.669.373l2.495-2.685 4.492 3.314c.644.475 1.56.115 1.714-.673l2.43-14.996a1.19 1.19 0 0 0-.304-1.281ZM9.45 14.37l-.34 3.553-1.156-3.746 10.427-6.861-8.93 7.054Z" />
  </svg>
);

export const SnapchatIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 3.2c-2.9 0-5 2.15-5 5.15 0 .75.1 1.45.2 2.05-.42.18-.92.18-1.35.02-.32-.12-.66.08-.68.42-.02.42.34.82.9 1.04.45.18.92.36.96.65.05.36-.42.88-1.08 1.38-.78.6-1.78 1.14-2.55 1.4-.34.12-.45.54-.21.8.42.45 1.18.88 2.18 1.14.22.06.38.24.43.47.1.46.28.88.58 1.06.34.2.82.12 1.44.02.72-.12 1.58-.26 2.52.26.62.34 1.18.68 1.68.68.5 0 1.06-.34 1.68-.68.94-.52 1.8-.38 2.52-.26.62.1 1.1.18 1.44-.02.3-.18.48-.6.58-1.06.05-.23.21-.41.43-.47 1-.26 1.76-.69 2.18-1.14.24-.26.13-.68-.21-.8-.77-.26-1.77-.8-2.55-1.4-.66-.5-1.13-1.02-1.08-1.38.04-.29.51-.47.96-.65.56-.22.92-.62.9-1.04-.02-.34-.36-.54-.68-.42-.43.16-.93.16-1.35-.02.1-.6.2-1.3.2-2.05C17 5.35 14.9 3.2 12 3.2Z" />
  </svg>
);

export const PortfolioGlobeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
    <path d="M3 9h18M3 15h18" />
  </svg>
);

export const SocialBrandIcon: React.FC<{ id: SocialPlatformId; className?: string }> = ({
  id,
  className = 'w-[21px] h-[21px]',
}) => {
  switch (id) {
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'tiktok':
      return <TikTokIcon className={className} />;
    case 'telegram':
      return <TelegramIcon className={className} />;
    case 'snapchat':
      return <SnapchatIcon className={className} />;
    case 'portfolio':
      return <PortfolioGlobeIcon className={className} />;
  }
};
