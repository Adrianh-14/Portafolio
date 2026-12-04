import type { Socials } from '@/lib/types';
import { GithubIcon, GlobeIcon, InstagramIcon, LinkedinIcon, XIcon } from './icons';

const META = {
  github: { label: 'GitHub', Icon: GithubIcon },
  linkedin: { label: 'LinkedIn', Icon: LinkedinIcon },
  x: { label: 'X', Icon: XIcon },
  instagram: { label: 'Instagram', Icon: InstagramIcon },
  website: { label: 'Sitio web', Icon: GlobeIcon },
} as const;

export function SocialLinks({ socials }: { socials: Socials }) {
  const entries = (Object.keys(META) as (keyof typeof META)[]).filter((k) => socials[k]);
  if (!entries.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {entries.map((k) => {
        const { label, Icon } = META[k];
        return (
          <li key={k}>
            <a
              href={socials[k]}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid size-10 place-items-center rounded-xl border border-line bg-glass text-dim transition hover:border-cyan/50 hover:text-cyan"
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
