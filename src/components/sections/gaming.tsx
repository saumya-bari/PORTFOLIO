import Image from 'next/image';
import type { GamingHighlight } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type GamingSectionProps = {
  data: GamingHighlight[];
};

export function GamingSection({ data }: GamingSectionProps) {
  return (
    <div>
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Gaming & Esports</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {data.map((highlight) => {
           const imagePlaceholder = PlaceHolderImages.find(p => p.id === highlight.image.id);
           return (
            <Card key={highlight.id}>
              <CardHeader>
                {imagePlaceholder && (
                  <Image
                      src={imagePlaceholder.imageUrl}
                      alt={highlight.game}
                      width={highlight.image.width}
                      height={highlight.image.height}
                      className="rounded-t-lg object-cover"
                      data-ai-hint={imagePlaceholder.imageHint}
                   />
                )}
                <CardTitle className="pt-4">{highlight.game}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{highlight.description}</p>
              </CardContent>
            </Card>
           )
        })}
      </div>
    </div>
  );
}
