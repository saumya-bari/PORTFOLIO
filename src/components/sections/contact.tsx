'use client';

import type { SocialLink } from '@/lib/types';
import { SocialIcons } from '@/components/social-icons';
import { Button } from '@/components/ui/button';
import { Mail, MapPin } from 'lucide-react';
import { GridDistortionBackground } from '@/components/ui/grid-distortion-background';

type ContactSectionProps = {
  socialLinks: SocialLink[];
};

export function ContactSection({ socialLinks }: ContactSectionProps) {
  return (
    <div className="grid-distortion-container rounded-lg p-4 md:p-8">
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-lg text-muted-foreground mb-8">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Let's connect.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 mb-8">
          <Button size="lg" asChild>
            <a href="mailto:sopanbari123@gmail.com"><Mail className="mr-2" /> Email Me</a>
          </Button>
          <div className="flex items-center text-muted-foreground">
            <MapPin className="mr-2 h-5 w-5" />
            <span>Jalgaon, Maharashtra, India</span>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <SocialIcons links={socialLinks} className="flex gap-6" />
        </div>
      </div>
      <GridDistortionBackground />
    </div>
  );
}
