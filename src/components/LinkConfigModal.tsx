import React, { useEffect, useRef, useState } from 'react';
import { X, Check, RotateCcw } from 'lucide-react';
import { ProfileConfig, SocialPlatformId } from '../config/profileConfig';

interface LinkConfigModalProps {
  isOpen: boolean;
  focusField?: 'phone' | 'email' | SocialPlatformId | null;
  config: ProfileConfig;
  onClose: () => void;
  onSave: (updated: ProfileConfig) => void;
  onReset: () => void;
}

export const LinkConfigModal: React.FC<LinkConfigModalProps> = ({
  isOpen,
  focusField,
  config,
  onClose,
  onSave,
  onReset,
}) => {
  const [phone, setPhone] = useState(config.contact.phone);
  const [email, setEmail] = useState(config.contact.email);
  const [socialValues, setSocialValues] = useState<Record<SocialPlatformId, string>>(() => {
    const map = {} as Record<SocialPlatformId, string>;
    config.socials.forEach((s) => {
      map[s.id] = s.value;
    });
    return map;
  });

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    if (isOpen) {
      setPhone(config.contact.phone);
      setEmail(config.contact.email);
      const map = {} as Record<SocialPlatformId, string>;
      config.socials.forEach((s) => {
        map[s.id] = s.value;
      });
      setSocialValues(map);

      if (focusField) {
        window.setTimeout(() => {
          inputRefs.current[focusField]?.focus();
        }, 80);
      }
    }
  }, [isOpen, focusField, config]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...config,
      contact: {
        ...config.contact,
        phone: phone.trim(),
        email: email.trim(),
      },
      socials: config.socials.map((item) => ({
        ...item,
        value: (socialValues[item.id] ?? '').trim(),
      })),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="link-config-title"
    >
      <div
        className="w-full sm:max-w-md max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#0B1528]/95 border border-[#38BDF8]/25 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(37,137,255,0.2)] p-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="link-config-title" className="text-lg font-bold tracking-tight text-white">
              Configure Contact &amp; Social Links
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Enter your real handles, numbers, or URLs. Saved in your browser and included in your VCF contact card.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
            aria-label="Close configuration modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label htmlFor="cfg-phone" className="block text-xs font-semibold text-slate-300 mb-1.5">
              Phone Number (Call button &amp; VCF)
            </label>
            <input
              id="cfg-phone"
              ref={(el) => {
                inputRefs.current['phone'] = el;
              }}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+251 912 345 678"
              className="w-full h-11 px-3.5 rounded-xl bg-[#070D19]/90 border border-[#38BDF8]/25 focus:border-[#38BDF8] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="cfg-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
              Email Address (Email button &amp; VCF)
            </label>
            <input
              id="cfg-email"
              ref={(el) => {
                inputRefs.current['email'] = el;
              }}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full h-11 px-3.5 rounded-xl bg-[#070D19]/90 border border-[#38BDF8]/25 focus:border-[#38BDF8] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
            />
          </div>

          <div className="pt-1 border-t border-white/10 space-y-3.5">
            {config.socials.map((item) => (
              <div key={item.id}>
                <label htmlFor={`cfg-${item.id}`} className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {item.label}
                </label>
                <input
                  id={`cfg-${item.id}`}
                  ref={(el) => {
                    inputRefs.current[item.id] = el;
                  }}
                  type="text"
                  value={socialValues[item.id] ?? ''}
                  onChange={(e) =>
                    setSocialValues((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder={item.placeholder}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#070D19]/90 border border-[#38BDF8]/25 focus:border-[#38BDF8] focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="min-h-[44px] px-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-xl bg-gradient-to-r from-[#2589FF] to-[#0EA5E9] hover:brightness-110 text-xs font-bold text-white shadow-[0_0_20px_rgba(37,137,255,0.4)] flex items-center gap-1.5 transition-all"
              >
                <Check className="w-4 h-4" />
                Save Links
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
