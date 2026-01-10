import { Layout } from '@/components/Layout';
import { HeroSection, ServicesSection, CTASection } from '@/components/sections/HomeSections';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
