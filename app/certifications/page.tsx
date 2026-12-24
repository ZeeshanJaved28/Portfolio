import { Button } from "@/components/ui/button";
import { FileText, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { certifications } from "@/lib/data";

const tabs = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI & ML" },
  { value: "security", label: "Cyber Security" },
];

export default function CertificationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      </div>

      <main className="container relative z-10 py-12">
        <div className="mb-8" data-reveal>
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-8 w-8 shrink-0 text-primary" />
            <h1 className="text-3xl md:text-5xl font-bold">Certifications</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Certificates from short courses and training that reflect my
            continuous learning.
          </p>
        </div>

        <Tabs defaultValue="all">
          <TabsList className="glass-card dark:glass-card-dark mb-6">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {certifications
                  .filter(
                    (c) => tab.value === "all" || c.category === tab.value,
                  )
                  .map((c) => (
                    <div
                      key={c.id}
                      className="glass-card dark:glass-card-dark p-6 rounded-2xl h-full flex flex-col animate-fade-in"
                    >
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl mb-2">
                          {c.title}
                        </CardTitle>
                        <CardDescription>{c.issuer}</CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 flex-grow flex flex-col justify-between">
                        <div>
                          <Badge className="w-fit mb-4">{c.date}</Badge>
                          {c.topics && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {c.topics.map((topic) => (
                                <Badge
                                  key={topic}
                                  variant="outline"
                                  className="font-normal"
                                >
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                        {c.url && (
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="w-full"
                          >
                            <a
                              href={c.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              View Certificate
                            </a>
                          </Button>
                        )}
                      </CardContent>
                    </div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
