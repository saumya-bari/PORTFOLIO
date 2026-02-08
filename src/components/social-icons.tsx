import {
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Twitch,
  Youtube,
  LucideProps,
  MessageSquare,
} from 'lucide-react';
import type { SocialLink } from '@/lib/types';

const iconMap: Record<SocialLink['name'], React.ComponentType<LucideProps>> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Twitter: Twitter,
  Instagram: Instagram,
  Twitch: Twitch,
  YouTube: Youtube,
  Discord: MessageSquare,
};

type SocialIconsProps = {
  links: SocialLink[];
  className?: string;
};

export function SocialIcons({ links, className }: SocialIconsProps) {
  return (
    <div className={className}>
      {links.map((link) => {
        const Icon = iconMap[link.name];
        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon className="h-5 w-5" />
          </a>
        );
      })}
    </div>
  );
}
