import PageContainer from "@/components/containers/page-container";
import SectionContainer from "@/components/containers/section-container";
import Projects from "@/components/sections/projects/Projects";
import React from "react";

function page() {
  return (
    <PageContainer>
      <SectionContainer className="py-20">
        <Projects />
      </SectionContainer>
    </PageContainer>
  );
}

export default page;
