import Link from 'next/link';
import type { NavLink, SocialLink } from '@/lib/types';
import { SocialIcons } from './social-icons';

type FooterProps = {
  name: string;
  navLinks: NavLink[];
  socialLinks: SocialLink[];
};

export function Footer({ name, navLinks, socialLinks }: FooterProps) {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-bold tracking-wider shiny-text">{name}</h3>
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()}. All Rights Reserved.</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold">Menu</h4>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold">Connect</h4>
            <SocialIcons links={socialLinks} className="flex gap-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}
