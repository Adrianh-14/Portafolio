import type { SVGProps } from 'react';
import { siFacebook, siGithub, siInstagram, siTiktok, siWhatsapp, siX, siYoutube } from 'simple-icons';

const Brand = ({ path, ...p }: { path: string } & SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden {...p}>
    <path d={path} />
  </svg>
);

export const GithubIcon = (p: SVGProps<SVGSVGElement>) => <Brand path={siGithub.path} {...p} />;
export const XIcon = (p: SVGProps<SVGSVGElement>) => <Brand path={siX.path} {...p} />;
export const InstagramIcon = (p: SVGProps<SVGSVGElement>) => <Brand path={siInstagram.path} {...p} />;
export const FacebookIcon = (p: SVGProps<SVGSVGElement>) => <Brand path={siFacebook.path} {...p} />;
export const TiktokIcon = (p: SVGProps<SVGSVGElement>) => <Brand path={siTiktok.path} {...p} />;
export const YoutubeIcon = (p: SVGProps<SVGSVGElement>) => <Brand path={siYoutube.path} {...p} />;
export const WhatsappIcon = (p: SVGProps<SVGSVGElement>) => <Brand path={siWhatsapp.path} {...p} />;

const Line = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props} />
);

export const LinkedinIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
  </Line>
);
export const GlobeIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </Line>
);
export const ArrowUpRight = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Line>
);
export const ArrowLeft = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </Line>
);
export const MailIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Line>
);
export const PinIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Line>
);
export const DownloadIcon = (p: SVGProps<SVGSVGElement>) => (
  <Line {...p}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </Line>
);
