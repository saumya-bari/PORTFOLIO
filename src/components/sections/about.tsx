"use client";

import type { AboutData } from '@/lib/types';
import { TypewriterHeading } from '@/components/ui/typewriter-heading';

type AboutSectionProps = {
  data: AboutData;
};

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <TypewriterHeading text={data.title} />
      </div>
      <div className="space-y-6 text-lg text-muted-foreground text-center">
        <p>{data.bio}</p>
        <p>{data.story}</p>
      </div>
    </div>
  );
}
