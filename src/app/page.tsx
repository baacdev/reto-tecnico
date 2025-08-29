import About from "@/components/sections/home/About";
import Blog from "@/components/sections/home/Blog";
import Clients from "@/components/sections/about/Clients";
import Faq from "@/components/sections/home/Faq";
import Hero from "@/components/sections/home/Hero";
import Projects from "@/components/sections/home/Projects";
import Reviews from "@/components/sections/home/Reviews";
import Services from "@/components/sections/home/Services";
import PageContainer from "@/components/containers/page-container";
import SectionContainer from "@/components/containers/section-container";

export default function Home() {
  return (
    <PageContainer>
      <SectionContainer className="py-20">
        <Hero />
      </SectionContainer>
      <SectionContainer className="min-w-full px-0 sm:px-0 lg:px-0 py-20">
        <About />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Projects />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Services />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Clients />
      </SectionContainer>
      <SectionContainer className="min-w-full px-0 sm:px-0 lg:px-0 py-20">
        <Reviews />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Faq />
      </SectionContainer>
      <SectionContainer className="py-20">
        <Blog />
      </SectionContainer>
    </PageContainer>
  );
}
