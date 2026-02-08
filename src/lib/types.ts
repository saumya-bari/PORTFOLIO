export type SocialLink = {
  name: 'LinkedIn' | 'GitHub' | 'Twitter' | 'Instagram' | 'Twitch' | 'YouTube' | 'Discord';
  url: string;
};

export type NavLink = {
  name: string;
  href: string;
};

export type PortfolioData = {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  socialLinks: SocialLink[];
  navLinks: NavLink[];
};

export type AboutData = {
  title: string;
  bio: string;
  story: string;
};

export type ProjectCard = {
  id: string;
  title: string;
  description: string;
  image: {
    id: string;
    width: number;
    height: number;
  };
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type ExperienceItem = {
  role: string;
  entity: string;
  period: string;
  description: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  year: string;
  url?: string;
};

export type GamingHighlight = {
  id: string;
  game: string;
  description: string;
  image: {
    id: string;
    width: number;
    height: number;
  };
};
