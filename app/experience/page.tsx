import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Briefcase, Linkedin, Download } from "lucide-react";
import { ExperienceCard } from "@/components/experience-card";
import { experiences, contactInfo, personalInfo } from "@/lib/data";

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      </div>

      <main className="container relative z-10 px-4 py-8 md:py-12">
        <div className="mb-8" data-reveal>
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Experience</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            From full-stack web apps to AI-powered systems across the Pakistan
            and beyond
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Button
              asChild
              className="group transition-smooth hover:bg-primary/90"
            >
              <a
                href={contactInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="mr-2 h-4 w-4" />
                View LinkedIn Profile
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="group transition-smooth hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <div
              key={experience.id}
              data-reveal
              style={
                {
                  "--reveal-delay": `${Math.min(index, 2) * 0.1}s`,
                } as CSSProperties
              }
            >
              <div className="glass-card dark:glass-card-dark rounded-2xl p-2 sm:p-4 md:p-8">
                <ExperienceCard experience={experience} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
