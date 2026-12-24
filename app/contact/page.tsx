import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import ContactForm from "@/components/contact-form";
import { contactInfo } from "@/lib/data";

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-40 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <main className="container relative z-10 mx-auto py-8 md:py-12">
        <div className="mb-8 text-center md:text-left animate-fade-in">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <MessageSquare className="h-7 w-7 md:h-8 md:w-8 text-primary" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Get in Touch
            </h1>
          </div>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto md:mx-0">
            Looking for scalable software solutions or AI-powered applications?
            Let's connect and collaborate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* Contact Form */}
          <div
            className="glass-card dark:glass-card-dark p-5 sm:p-6 rounded-2xl w-full min-w-0"
            data-reveal
            data-reveal-md="now"
          >
            <h3 className="text-xl font-semibold mb-4">Send a Message</h3>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4 h-full w-full min-w-0">
            <div
              className="glass-card dark:glass-card-dark p-5 sm:p-6 rounded-2xl min-w-0"
              data-reveal
              data-reveal-md="now"
            >
              <h3 className="text-xl font-semibold mb-4">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  <div className="p-2.5 rounded-lg bg-primary/10 shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="font-medium text-[15px] sm:text-base hover:text-primary transition-colors"
                    >
                      {contactInfo.email.split("@")[0]}
                      <wbr />@{contactInfo.email.split("@")[1]}
                    </a>
                  </div>
                </div>

                {contactInfo.phone && (
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="p-2.5 rounded-lg bg-primary/10 shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <a
                        href={`tel:${contactInfo.phone}`}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4 min-w-0">
                  <div className="p-2.5 rounded-lg bg-primary/10 shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{contactInfo.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div
              className="glass-card dark:glass-card-dark p-5 sm:p-6 rounded-2xl flex-1 flex flex-col justify-center"
              data-reveal
              data-reveal-md="now"
            >
              <h3 className="text-lg font-semibold mb-3">Connect with me</h3>
              <div className="flex gap-4">
                {contactInfo.socialLinks.linkedin && (
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    className="glass-card dark:glass-card-dark hover:scale-110 transition-smooth hover:bg-primary hover:text-primary-foreground hover:border-primary"
                  >
                    <a
                      href={contactInfo.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </Button>
                )}
                {contactInfo.socialLinks.github && (
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                    className="glass-card dark:glass-card-dark hover:scale-110 transition-smooth hover:bg-primary hover:text-primary-foreground hover:border-primary"
                  >
                    <a
                      href={contactInfo.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
