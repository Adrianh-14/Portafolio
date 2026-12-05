import { SOCIAL_KEYS, type Socials } from '@/lib/types';
import { FacebookIcon, GithubIcon, GlobeIcon, InstagramIcon, LinkedinIcon, TiktokIcon, XIcon, YoutubeIcon } from './icons';

export const SOCIAL_META = {
  github: { label: 'GitHub', Icon: GithubIcon },
  linkedin: { label: 'LinkedIn', Icon: LinkedinIcon },
  instagram: { label: 'Instagram', Icon: InstagramIcon },
  facebook: { label: 'Facebook', Icon: FacebookIcon },
  tiktok: { label: 'TikTok', Icon: TiktokIcon },
  youtube: { label: 'YouTube', Icon: YoutubeIcon },
  x: { label: 'X', Icon: XIcon },
  website: { label: 'Sitio web', Icon: GlobeIcon },
} as const;

/** Botones cuadrados con el logo de cada red que tenga enlace en el admin. */
export function SocialLinks({ socials, className = '' }: { socials: Socials; className?: string }) {
  const entries = SOCIAL_KEYS.filter((k) => socials[k]);
  if (!entries.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {entries.map((k) => {
        const { label, Icon } = SOCIAL_META[k];
        return (
          <li key={k}>
            <a
              href={socials[k]}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="grid size-11 place-items-center rounded-xl border border-line bg-[rgb(22_22_26/0.62)] text-dim transition hover:border-cyan/50 hover:text-cyan"
            >
              <Icon width={18} height={18} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
