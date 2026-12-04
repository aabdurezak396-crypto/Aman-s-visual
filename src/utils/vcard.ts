import { ProfileConfig, resolveSocialUrl } from '../config/profileConfig';

function escapeVCardText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function buildVCardContent(config: ProfileConfig): string {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardText(config.contact.fullName)}`,
    `N:;${escapeVCardText(config.contact.fullName)};;;`,
    `ORG:${escapeVCardText(config.contact.organization)}`,
    `TITLE:${escapeVCardText(config.contact.jobTitle)}`,
  ];

  const phone = config.contact.phone.trim();
  if (phone) {
    lines.push(`TEL;TYPE=CELL,VOICE:${phone.replace(/[^\d+]/g, '')}`);
  }

  const email = config.contact.email.trim();
  if (email) {
    lines.push(`EMAIL;TYPE=INTERNET,WORK:${email}`);
  }

  const portfolioItem = config.socials.find((s) => s.id === 'portfolio');
  const portfolioUrl = portfolioItem ? resolveSocialUrl('portfolio', portfolioItem.value) : '';
  if (portfolioUrl) {
    lines.push(`URL:${portfolioUrl}`);
  }

  config.socials.forEach((item) => {
    if (item.id === 'portfolio') return;
    const url = resolveSocialUrl(item.id, item.value);
    if (url) {
      lines.push(`X-SOCIALPROFILE;TYPE=${item.id}:${url}`);
    }
  });

  lines.push(`NOTE:${escapeVCardText(`${config.subtitle} — ${config.description}`)}`);
  lines.push('END:VCARD');

  return lines.join('\r\n');
}

export function downloadVCard(config: ProfileConfig): void {
  const vcfContent = buildVCardContent(config);
  const blob = new Blob([vcfContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'Amans_Visual.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
