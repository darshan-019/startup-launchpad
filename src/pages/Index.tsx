import { Layout } from '@/components/Layout';
import { HeroSection, ServicesSection } from '@/components/sections/HomeHeroServices';
import { WhyChooseUsSection, OurProcessSection, FinalCTASection } from '@/components/sections/HomeAdditionalSections';
import { SEO, organizationSchema, serviceSchema } from '@/components/SEO';

const Index = () => {
  return (
    <Layout>
      <SEO
        title="Custom Web Development for Growing Businesses"
        description="Professional website and web application development services for startups and SMBs. Quality code, modern design, ongoing support."
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [organizationSchema, serviceSchema],
        }}
      />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <OurProcessSection />
      <FinalCTASection />
    </Layout>
  );
};

export default Index;
