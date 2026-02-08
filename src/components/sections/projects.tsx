import Image from 'next/image';
import type { ProjectCard } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProjectsSectionProps = {
  data: ProjectCard[];
};

export function ProjectsSection({ data }: ProjectsSectionProps) {
  return (
    <div>
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Projects / Work</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.map((project) => {
          const imagePlaceholder = PlaceHolderImages.find(p => p.id === project.image.id);
          return (
            <Card key={project.id} className="flex flex-col">
              <CardHeader>
                {imagePlaceholder && (
                   <Image
                      src={imagePlaceholder.imageUrl}
                      alt={project.title}
                      width={project.image.width}
                      height={project.image.height}
                      className="rounded-t-lg object-cover"
                      data-ai-hint={imagePlaceholder.imageHint}
                   />
                )}
                <CardTitle className="pt-4">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                {project.liveUrl && <Button asChild><a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink /> Live Demo</a></Button>}
                {project.sourceUrl && <Button variant="outline" asChild><a href={project.sourceUrl} target="_blank" rel="noopener noreferrer"><Github /> Source</a></Button>}
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
