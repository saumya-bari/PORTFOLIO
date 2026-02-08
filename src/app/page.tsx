import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/sections/about';
import { ProjectsSection } from '@/components/sections/projects';
import { SkillsSection } from '@/components/sections/skills';
import { CertificationsSection } from '@/components/sections/certifications';
import { ExperienceSection } from '@/components/sections/experience';
import { ContactSection } from '@/components/sections/contact';
import { portfolioData, aboutData, projectsData, skillsData, certificationsData, experienceData, educationData, gamingData } from '@/lib/data';
import { FeaturedLinksSection } from '@/components/sections/featured-links';
import { EducationSection } from '@/components/sections/education';
import { Footer } from '@/components/footer';
import { GamingSection } from '@/components/sections/gaming';
import { ScrollReveal } from '@/components/scroll-reveal';


export default function Home() {
  const sectionIds = portfolioData.navLinks.map(link => link.href.substring(1));

  return (
    <div className="flex flex-col min-h-screen">
      <Header name={portfolioData.name} navLinks={portfolioData.navLinks} sectionIds={sectionIds} />
      <main className="flex-grow">
        <HeroSection
          projects={projectsData}
        />
        
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <section id="about" className="py-20 md:py-32">
              <AboutSection data={aboutData} />
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section id="skills" className="py-20 md:py-32">
              <SkillsSection data={skillsData} />
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section id="education" className="py-20 md:py-32">
              <EducationSection data={educationData} />
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section id="experience" className="py-20 md:py-32">
              <ExperienceSection data={experienceData} />
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section id="projects" className="py-20 md:py-32">
              <ProjectsSection data={projectsData.slice(1)} />
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section id="gaming" className="py-20 md:py-32">
              <GamingSection data={gamingData} />
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section id="certifications" className="py-20 md:py-32">
              <CertificationsSection data={certificationsData} />
            </section>
          </ScrollReveal>
          
          <ScrollReveal>
            <section id="featured-links" className="py-20 md:py-32">
              <FeaturedLinksSection />
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section id="contact" className="py-20 md:py-32">
              <ContactSection socialLinks={portfolioData.socialLinks} />
            </section>
          </ScrollReveal>
        </div>
      </main>
      <Footer name={portfolioData.name} navLinks={portfolioData.navLinks} socialLinks={portfolioData.socialLinks} />
    </div>
  );
}
