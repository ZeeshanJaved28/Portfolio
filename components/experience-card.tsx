import { Braces, Code, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Experience } from "@/lib/types";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <Card className="border-none shadow-none transition-smooth bg-transparent">
      <CardHeader className="px-3 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start">
          <div className="min-w-0 space-y-1.5">
            <CardTitle className="text-xl sm:text-2xl leading-tight transition-colors hover:text-primary">
              {experience.title}
            </CardTitle>
            <CardDescription>
              {experience.company} ({experience.location})
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
            <Badge className="whitespace-nowrap transition-smooth hover:bg-primary/10">
              {experience.startDate} - {experience.endDate}
            </Badge>
            {experience.duration !== experience.endDate && (
              <span className="text-xs text-muted-foreground sm:mr-1">
                {experience.duration}
              </span>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 px-3 sm:px-6">
        <div>
          <p className="text-muted-foreground leading-relaxed">
            {experience.description}
          </p>
          <div
            className="w-full h-[1px] min-h-[1px] bg-gradient-to-r from-transparent via-border to-transparent my-4 shrink-0"
            role="separator"
            aria-hidden="true"
          />
          <ul className="list-disc pl-5 text-muted-foreground space-y-1.5">
            {experience.achievements.map((achievement, index) => (
              <li key={index} className="leading-relaxed">
                {achievement}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-sm uppercase tracking-wide text-primary mb-3">
            Tools & Technologies
          </h4>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 mt2 text-sm sm:text-base">
            {experience.tools.map((tool) => (
              <li
                key={tool}
                className="flex min-w-0 items-center gap-2 transition-smooth hover:text-primary"
              >
                <Braces className="h-4 w-4 shrink-0 text-primary" />
                <span className="break-words min-w-0">{tool}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-medium text-sm uppercase tracking-wide text-primary mb-3">
            Programming Languages
          </h4>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 text-sm sm:text-base">
            {experience.languages.map((lang) => (
              <li
                key={lang}
                className="flex min-w-0 items-center gap-2 transition-smooth hover:text-primary"
              >
                <Code className="h-4 w-4 shrink-0 text-primary" />
                <span className="break-words min-w-0">{lang}</span>
              </li>
            ))}
          </ul>
        </div>

        {experience.recommendationLetterUrl && (
          <div className="pt-4">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="h-auto whitespace-normal py-2 transition-smooth hover:bg-primary hover:text-primary-foreground"
            >
              <a
                href={experience.recommendationLetterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span>View Recommendation Letter</span>
              </a>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
