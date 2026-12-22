"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Home,
  Briefcase,
  Code,
  Award,
  FileText,
  GraduationCap,
  Mail,
  Menu,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ModeToggle } from "@/components/mode-toggle";
import { personalInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Experience", href: "/experience", icon: Briefcase },
  { name: "Projects", href: "/projects", icon: Code },
  { name: "Achievements", href: "/achievements", icon: Award },
  { name: "Certifications", href: "/certifications", icon: FileText },
  { name: "Education", href: "/education", icon: GraduationCap },
  { name: "Contact", href: "/contact", icon: Mail },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Hysteresis: 80px par pill banta hai, 30px se neeche aane par wapas normal.
    // Isse threshold ke aas-paas scroll karne par flicker nahi hota.
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 30 : y > 80));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname === `${href}/`;
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      {/* Outer: sirf top gap animate hota hai */}
      <div
        className={cn(
          "container transition-[padding] duration-500 ease-out motion-reduce:transition-none",
          isScrolled ? "pt-3" : "pt-0",
        )}
      >
        {/* Bar: har property dono states me defined hai, isliye sab smoothly interpolate hoti hai */}
        <div
          className={cn(
            "mx-auto flex h-16 items-center justify-between border backdrop-blur-xl",
            "transition-[max-width,border-radius,background-color,border-color,box-shadow,padding] duration-500 ease-out motion-reduce:transition-none",
            isScrolled
              ? "max-w-6xl rounded-[32px] border-border/40 bg-background/75 px-6 shadow-lg shadow-black/5"
              : "max-w-full rounded-none border-transparent border-b-border/20 bg-background/40 px-4 shadow-none",
          )}
        >
          <Link
            href="/"
            className="text-lg sm:text-xl font-bold hover:text-primary transition-colors whitespace-nowrap"
          >
            {personalInfo.name}
          </Link>

          <div className="flex items-center gap-2">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  title={item.name}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-all duration-300",
                    isActive(item.href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span className="hidden xl:inline">{item.name}</span>
                </Link>
              ))}
            </nav>

            {/* Mobile Navigation */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden h-9 w-9 rounded-full"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>

                <nav className="flex flex-col gap-1 mt-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSheetOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                        isActive(item.href)
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <div className="flex items-center justify-center">
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}