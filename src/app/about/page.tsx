import PageContainer from "@/components/containers/page-container";
import SectionContainer from "@/components/containers/section-container";
import Approach from "@/components/sections/about/Approach";
import Awards from "@/components/sections/about/Awards";
import Clients from "@/components/sections/about/Clients";
import Hero from "@/components/sections/about/Hero";
import JobExperience from "@/components/sections/about/JobExperience";
import React from "react";

export default function AboutPage() {
  return (
    <PageContainer>
      <SectionContainer className="py-20">
        <Hero />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Approach />
      </SectionContainer>
      <SectionContainer className="py-20">
        <JobExperience />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Awards />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Clients />
      </SectionContainer>
    </PageContainer>
  );
}
