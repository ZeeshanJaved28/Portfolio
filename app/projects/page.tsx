import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Code, Github } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects, contactInfo } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      </div>

      <main className="container relative z-10 py-12">
        <div className="mb-8" data-reveal>
          <div className="flex items-center gap-3 mb-2">
            <Code className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Projects</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            A collection of my work and side projects
          </p>
          <Button
            asChild
            className="mt-4 group transition-smooth hover:bg-primary/90"
          >
            <a
              href="https://github.com/ZeeshanJaved28?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-4 w-4" />
              View All Projects on GitHub
            </a>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="row-span-3 grid gap-y-0 [grid-template-rows:subgrid]"
              data-reveal
              style={
                { "--reveal-delay": `${(index % 3) * 0.08}s` } as CSSProperties
              }
            >
              <div className="glass-card dark:glass-card-dark rounded-2xl overflow-hidden row-span-3 grid gap-y-0 [grid-template-rows:subgrid]">
                <ProjectCard project={project} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
