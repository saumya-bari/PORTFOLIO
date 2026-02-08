import type { SkillCategory } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BackgroundBeams } from '@/components/ui/background-beams';

type SkillsSectionProps = {
  data: SkillCategory[];
};

export function SkillsSection({ data }: SkillsSectionProps) {
  return (
    <div className="relative rounded-lg p-4 md:p-8 overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center relative z-10">Skills</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
        {data.map((category) => (
          <Card key={category.title} className="bg-background/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{category.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => <Badge key={skill} variant="default">{skill}</Badge>)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <BackgroundBeams />
    </div>
  );
}
