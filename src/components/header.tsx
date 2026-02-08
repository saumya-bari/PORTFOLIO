"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import type { NavLink } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

type HeaderProps = {
  name: string;
  navLinks: NavLink[];
  sectionIds: string[];
};

export function Header({ name, navLinks, sectionIds }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [animatingLink, setAnimatingLink] = useState<string | null>(null);

  const activeId = useScrollSpy(sectionIds, {
    rootMargin: '0% 0% -80% 0%',
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
    setAnimatingLink(href);
    setTimeout(() => {
      setAnimatingLink(null);
    }, 1000);
  };

  const renderNavLink = (link: NavLink, isMobile: boolean = false) => {
    const isAnimating = animatingLink === link.href;
    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={() => handleLinkClick(link.href)}
        className={cn(
          'font-medium transition-colors hover:text-primary',
          isMobile ? 'text-lg' : 'text-sm',
          activeId === link.href.substring(1)
            ? 'text-primary'
            : isMobile
            ? 'text-foreground'
            : 'text-muted-foreground'
        )}
      >
        {isAnimating ? (
          <span className="flex" aria-hidden="true">
            {link.name.split('').map((char, i) => (
              <span
                key={i}
                className="animate-jump"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </span>
        ) : (
          <span>{link.name}</span>
        )}
        {isAnimating && <span className="sr-only">{link.name}</span>}
      </Link>
    );
  };

  return (
    <header
      id="home"
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'border-b border-border/40 backdrop-blur-lg' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="#home" className="text-lg font-bold tracking-wider">
          <span className="shiny-text">{name}</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => renderNavLink(link))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <nav className="flex flex-col items-center gap-4 py-4 border-t">
            {navLinks.map((link) => renderNavLink(link, true))}
          </nav>
        </div>
      )}
    </header>
  );
}
