import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Github, Linkedin, FileText, Shield } from 'lucide-react';

const links = [
    {
        title: "GitHub Profile",
        icon: Github,
        url: "https://github.com/saumya-bari"
    },
    {
        title: "TryHackMe Profile",
        icon: Shield,
        url: "https://tryhackme.com/p/saumyabari"
    },
    {
        title: "LinkedIn Profile",
        icon: Linkedin,
        url: "https://www.linkedin.com/in/saumya-bari-b97b51243"
    },
    {
        title: "Resume PDF",
        icon: FileText,
        url: "#",
        download: true
    }
];

export function FeaturedLinksSection() {
    const allLinks = [...links, ...links]; // Duplicate for seamless scroll
    return (
        <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Featured Links</h2>
            <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
                <div className="flex w-max animate-infinite-scroll hover:[animation-play-state:paused]">
                    {allLinks.map((link, index) => (
                        <div key={index} className="mx-4">
                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="group" download={link.download}>
                                <Card className="flex flex-col items-center justify-center text-center p-6 h-full w-64 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary">
                                    <link.icon className="h-12 w-12 mb-4 text-primary" />
                                    <CardHeader>
                                        <CardTitle className="transition-colors duration-300 group-hover:text-primary">{link.title}</CardTitle>
                                    </CardHeader>
                                </Card>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
