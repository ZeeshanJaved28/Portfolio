import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { certifications } from "@/lib/data";

export default function CertificationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      </div>

      <main className="container relative z-10 py-12">
        <div className="mb-8" data-reveal>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Certifications</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Professional credentials reflecting my technical skills and
            continuous learning.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, index) => (
            <div
              key={certification.id}
              data-reveal
              style={
                { "--reveal-delay": `${(index % 3) * 0.08}s` } as CSSProperties
              }
            >
              <div className="glass-card dark:glass-card-dark p-6 rounded-2xl h-full flex flex-col">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-xl mb-2">
                    {certification.title}
                  </CardTitle>
                  <CardDescription>{certification.issuer}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 flex-grow flex flex-col justify-between">
                  <Badge className="w-fit mb-4">{certification.date}</Badge>
                  {certification.url && (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="w-full"
                    >
                      <a
                        href={certification.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>View Certification</span>
                      </a>
                    </Button>
                  )}
                </CardContent>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
