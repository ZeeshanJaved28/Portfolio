import { Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { personalInfo, contactInfo } from "@/lib/data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/20 py-5">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
        <div className="flex gap-2">
          {contactInfo.socialLinks.linkedin && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={contactInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
          )}
          {contactInfo.socialLinks.github && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={contactInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </footer>
  )
}