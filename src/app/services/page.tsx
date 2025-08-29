import PageContainer from "@/components/containers/page-container";
import SectionContainer from "@/components/containers/section-container";
import Reviews from "@/components/sections/home/Reviews";
import Services from "@/components/sections/services/Services";
import React from "react";

export default function page() {
  return (
    <PageContainer>
      <SectionContainer className="py-20">
        <Services />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Reviews />
      </SectionContainer>
    </PageContainer>
  );
}
