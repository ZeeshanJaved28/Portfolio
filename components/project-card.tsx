"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Github, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(project.image) && !failed;

  return (
    <Card className="group row-span-3 grid gap-y-0 [grid-template-rows:subgrid] overflow-hidden border-none bg-transparent shadow-none transition-smooth hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-video shrink-0 overflow-hidden bg-muted/30">
        {hasImage ? (
          <>
            {/* blurred background */}
            <Image
              src={project.image}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="scale-110 object-cover opacity-40 blur-xl"
            />
            {/* full image */}
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              onError={() => setFailed(true)}
              className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              aria-label={`View ${project.title} image in full screen`}
              className="absolute right-3 top-3 rounded-md bg-black/70 p-2 text-white transition-opacity focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No preview available
          </div>
        )}
      </div>

      <CardHeader>
        <CardTitle className="transition-colors group-hover:text-primary">
          {project.title}
        </CardTitle>
        <CardDescription className="text-justify hyphens-auto">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        {project.technologies.length > 0 && (
          <div>
            <h4 className="mb-2 text-sm font-medium">Technologies:</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-auto flex gap-2">
            {project.githubUrl && (
              <Button size="sm" variant="outline" asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-1 h-4 w-4" />
                  Code
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button size="sm" variant="outline" asChild>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        )}
      </CardContent>

      {hasImage && (
        <dialog
          ref={dialogRef}
          aria-label={project.title}
          onClick={() => dialogRef.current?.close()}
          className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-black/95 p-0"
        >
          <div className="relative h-full w-full">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="100vw"
              className="object-contain p-4 md:p-12"
            />
            <button
              type="button"
              aria-label="Close full screen"
              className="absolute right-4 top-4 rounded-md bg-white/15 p-2 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </dialog>
      )}
    </Card>
  );
}
