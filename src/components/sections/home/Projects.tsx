"use client";

import { projects } from "@/data/projects";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  slug: string;
}
function ProjectCard({
  project,
  zIndex,
}: {
  project: Project;
  zIndex: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <motion.div
      ref={cardRef}
      className="sticky top-0 flex items-center justify-center py-10"
      style={{ zIndex, scale }}
    >
      <div className="bg-white rounded-3xl border border-gray-300 overflow-hidden">
        <div className="md:grid md:grid-cols-2 gap-8 items-stretch">
          {/* Columna izquierda */}
          <div className="flex flex-col justify-between h-full p-15">
            <h3 className="text-3xl md:text-4xl font-bold text-black">
              {project.title}
            </h3>

            <div className="flex flex-col items-start justify-start space-y-4 text-center md:text-left">
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag: string, i: number) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-gray-900 text-lg leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex justify-center md:justify-start mt-6">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors"
              >
                View full Project
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Columna derecha (Imagen) */}
          <div className="relative overflow-hidden">
            <Image
              height={500}
              width={800}
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <>
      <h2 className="text-6xl md:text-7xl lg:text-[150px] font-bold text-black">
        Recent Projects
      </h2>

      <div className="relative">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            zIndex={projects.length + index}
          />
        ))}
      </div>
    </>
  );
}
