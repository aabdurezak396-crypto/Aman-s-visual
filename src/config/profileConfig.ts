export type SocialPlatformId =
  | 'whatsapp'
  | 'instagram'
  | 'tiktok'
  | 'telegram'
  | 'snapchat'
  | 'portfolio';

export interface SocialLinkItem {
  id: SocialPlatformId;
  label: string;
  /** Full URL or username/phone (auto-formatted). Leave empty until configured to avoid fake links. */
  value: string;
  placeholder: string;
  helperText: string;
}

export interface ProfileConfig {
  badge: string;
  brandName: string;
  verified: boolean;
  subtitle: string;
  description: string;
  avatarUrl: string;
  contact: {
    fullName: string;
    organization: string;
    jobTitle: string;
    phone: string;
    email: string;
  };
  socials: SocialLinkItem[];
}

/**
 * ============================================================================
 * CENTRALIZED PROFILE & SOCIAL LINKS CONFIGURATION
 * Edit your real phone number, email, and social profile links below.
 * Empty values will prompt a quick setup modal when clicked instead of
 * routing to fake placeholder URLs.
 * ============================================================================
 */
export const PROFILE_CONFIG: ProfileConfig = {
  badge: 'CREATIVE DESIGNER',
  brandName: "AMAN'S VISUAL",
  verified: true,
  subtitle: 'CREATIVE DIGITAL IDENTITY',
  description: 'GRAPHIC DESIGN • VIDEO EDITING • DIGITAL MARKETING',
  avatarUrl: '/assets/aistudio/IMG_2837_496377fe.JPG',
  contact: {
    fullName: "Aman's Visual",
    organization: "AMAN'S VISUAL",
    jobTitle: 'Creative Designer — Graphic Design, Video Editing & Digital Marketing',
    phone: '', // e.g. '+251912345678'
    email: 'aabdurezak396@gmail.com',
  },
  socials: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '', // e.g. '+251912345678' or 'https://wa.me/251912345678'
      placeholder: '+251 912 345 678 or https://wa.me/...',
      helperText: 'Enter your WhatsApp phone number with country code or wa.me link',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: '', // e.g. '@amansvisual' or 'https://instagram.com/amansvisual'
      placeholder: '@username or https://instagram.com/username',
      helperText: 'Enter your Instagram handle or full profile URL',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      value: '', // e.g. '@amansvisual' or 'https://www.tiktok.com/@amansvisual'
      placeholder: '@username or https://tiktok.com/@username',
      helperText: 'Enter your TikTok handle or full profile URL',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      value: '', // e.g. '@amansvisual' or 'https://t.me/amansvisual'
      placeholder: '@username or https://t.me/username',
      helperText: 'Enter your Telegram username or t.me link',
    },
    {
      id: 'snapchat',
      label: 'Snapchat',
      value: '@amanabdu25',
      placeholder: '@username or https://www.snapchat.com/add/username',
      helperText: 'Enter your Snapchat username or profile URL',
    },
    {
      id: 'portfolio',
      label: 'Portfolio Website',
      value: '', // e.g. 'https://amansvisual.com'
      placeholder: 'https://yourportfolio.com',
      helperText: 'Enter the full URL to your creative portfolio website',
    },
  ],
};

export function resolvePhoneHref(raw: string): string {
  const cleaned = raw.trim().replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export function resolveEmailHref(raw: string): string {
  const cleaned = raw.trim();
  return cleaned ? `mailto:${cleaned}` : '';
}

export function resolveSocialUrl(id: SocialPlatformId, raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  switch (id) {
    case 'whatsapp': {
      const digits = trimmed.replace(/[^\d]/g, '');
      if (trimmed.toLowerCase().startsWith('wa.me/')) {
        return `https://${trimmed}`;
      }
      return digits ? `https://wa.me/${digits}` : '';
    }
    case 'instagram': {
      if (trimmed.toLowerCase().includes('instagram.com')) {
        return `https://${trimmed.replace(/^\/+/, '')}`;
      }
      const handle = trimmed.replace(/^@+/, '');
      return handle ? `https://instagram.com/${handle}` : '';
    }
    case 'tiktok': {
      if (trimmed.toLowerCase().includes('tiktok.com')) {
        return `https://${trimmed.replace(/^\/+/, '')}`;
      }
      const handle = trimmed.replace(/^@+/, '');
      return handle ? `https://www.tiktok.com/@${handle}` : '';
    }
    case 'telegram': {
      if (trimmed.toLowerCase().includes('t.me')) {
        return `https://${trimmed.replace(/^\/+/, '')}`;
      }
      const handle = trimmed.replace(/^@+/, '');
      return handle ? `https://t.me/${handle}` : '';
    }
    case 'snapchat': {
      if (trimmed.toLowerCase().includes('snapchat.com')) {
        return `https://${trimmed.replace(/^\/+/, '')}`;
      }
      const handle = trimmed.replace(/^@+/, '');
      return handle ? `https://www.snapchat.com/add/${handle}` : '';
    }
    case 'portfolio': {
      return `https://${trimmed.replace(/^\/+/, '')}`;
    }
  }
}
