import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GraduationCap, CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { educations } from "@/lib/data";

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-40 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <main className="container relative z-10 py-12">
        {/* <Button variant="ghost" asChild className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button> */}

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Education</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            My academic journey and educational milestones.
          </p>
        </div>

        <div className="space-y-6">
          {educations.map((education, index) => (
            <div
              key={education.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="glass-card dark:glass-card-dark p-8 rounded-2xl">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-6 mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl font-semibold mb-2">
                      {education.institution}
                    </h3>
                    <p className="text-muted-foreground text-lg mb-1">
                      {education.degree}
                    </p>
                    {education.grade && (
                      <p className="text-sm text-muted-foreground">
                        {education.grade}
                      </p>
                    )}
                    {education.subjects && education.subjects.length > 0 && (
                      <div className="mt-4">
                        <div className="flex flex-wrap gap-2.5">
                          {education.subjects.map((subject) => (
                            <Badge
                              key={subject}
                              variant="secondary"
                              className="rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-normal leading-snug whitespace-normal text-left transition-colors hover:bg-primary/15 hover:text-primary"
                            >
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <Badge className="shrink-0 w-fit whitespace-nowrap gap-2 rounded-full px-4 py-2 text-sm font-medium">
                    <CalendarDays className="h-4 w-4" />
                    {education.startDate} - {education.endDate}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{education.location}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
