import type { ExperienceItem } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BackgroundBeams } from '@/components/ui/background-beams';

type ExperienceSectionProps = {
  data: ExperienceItem[];
};

export function ExperienceSection({ data }: ExperienceSectionProps) {
  return (
    <div className="relative rounded-lg p-4 md:p-8 overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center relative z-10">Experience</h2>
      <div className="relative max-w-3xl mx-auto pl-8 z-10">
        <div className="absolute left-4 top-0 h-full w-0.5 bg-border"></div>
        <div className="space-y-12">
          {data.map((item, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-10 top-1.5 h-4 w-4 rounded-full bg-primary"></div>
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>{item.role}</CardTitle>
                  <CardDescription>{item.entity} • {item.period}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
      <BackgroundBeams />
    </div>
  );
}
