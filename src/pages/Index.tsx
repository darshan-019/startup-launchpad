import { Layout } from '@/components/Layout';
import { HeroSection, ServicesSection } from '@/components/sections/HomeHeroServices';
import { WhyChooseUsSection, OurProcessSection, FinalCTASection } from '@/components/sections/HomeAdditionalSections';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <OurProcessSection />
      <FinalCTASection />
    </Layout>
  );
};

export default Index;
