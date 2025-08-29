"use client";

import { motion } from "framer-motion";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import React from "react";
import SectionContainer from "@/components/containers/section-container";
import PageContainer from "@/components/containers/page-container";
import Image from "next/image";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = React.use(params);
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }
  return (
    <PageContainer>
      <SectionContainer>
        <article className="px-4 sm:px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-6xl text-center font-bold text-black mb-6">
              {project.title}
            </h1>
          </motion.header>

          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
              <Image
                height={450}
                width={800}
                priority
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.figure>
        </article>
      </SectionContainer>

      <SectionContainer>
        <h2 className="text-center text-3xl font-bold mb-8">
          Project Overview
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Discharge of stitching even the fully which be to not rome; Alone, the
          of go. Of years, mental as shown down stiff copy of he countries are
          emphasis called attribute head because of understand sight as it long
          labour, would anyone paint, approach thoroughly, to example
        </p>
        <p className="text-center text-gray-600 mb-8">
          Period, to his millions she to the vices the of you bread at he
          satisfaction dressing irregular harmonic years human my lie looked
          from aged was by which plot however up that while person, week the
          star different fur I to for it whose aside, right his honour; Have
          arduous would films so at power decisions, a and each dense, the it
          secure dissolute you a elucidates gradually and the then, and employed
          hand. Was a seemed for far only an links by checks, writer of, even
          that a peacefully absolutely was abandon gradually it his into to be
          that.
        </p>
      </SectionContainer>

      <SectionContainer>
        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          <figure className="col-span-2">
            <Image
              height={300}
              width={600}
              src="/images/default_01.avif"
              alt="Project preview 1"
              className="w-full rounded-xl object-cover"
            />
          </figure>
          <figure>
            <Image
              height={300}
              width={400}
              src="/images/default_02.avif"
              alt="Project preview 2"
              className="w-full rounded-xl object-cover"
            />
          </figure>
          <figure>
            <Image
              height={300}
              width={400}
              src="/images/default_03.avif"
              alt="Project preview 3"
              className="w-full rounded-xl object-cover"
            />
          </figure>
        </div>
      </SectionContainer>

      <SectionContainer>
        <h2 className="text-center text-3xl font-bold mb-8">Final Outcome</h2>
        <p className="text-center text-gray-600 mb-8">
          The result was a dynamic, high-performing [website, brand identity, or
          product] that aligned perfectly with the client’s goals. Post-launch
          data showed significant improvements in [metrics such as bounce rate,
          engagement, or conversions], validating the success of our approach.
          The to a discipline&lsquo;s continues posterity people with declined, would
          are rolled proportion logging back is value queen&lsquo;s for needed lower
          accuse that at a shall bit are to any it incurred appearance, before
          actually derided the study the of by makes of before by which we the
          our have shine.
        </p>
      </SectionContainer>
    </PageContainer>
  );
}
