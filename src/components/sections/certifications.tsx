import type { CertificationItem } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import { Particles } from '@/components/ui/particles';

type CertificationsSectionProps = {
  data: CertificationItem[];
};

export function CertificationsSection({ data }: CertificationsSectionProps) {
  return (
    <div className="relative rounded-lg p-4 md:p-8 overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center relative z-10">Certifications</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
        {data.map((item, index) => (
          <a
            key={index}
            href={item.url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            aria-label={`View credential for ${item.title}`}
          >
            <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm border-border transition-colors duration-300 group-hover:border-primary">
              <CardHeader className="flex-grow">
                <CardTitle className="transition-colors duration-300 group-hover:text-primary">{item.title}</CardTitle>
                <CardDescription>{item.issuer} • {item.year}</CardDescription>
              </CardHeader>
              <CardContent>
                {item.url && (
                  <div className="flex items-center text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                    View Credential
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </div>
                )}
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
      <Particles className="absolute inset-0" quantity={100} />
    </div>
  );
}
