import { Layout } from "@/components/Layout";
import { Container } from "@/components/ui/container";

export default function Terms() {
  return (
    <Layout>
      <Container className="py-24 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">
          Terms & Conditions
        </h1>

        <p className="text-muted-foreground mb-6">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-sm leading-7 text-muted-foreground">

          <h2 className="text-lg font-semibold text-foreground">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing this website, you agree to comply with these Terms
            and Conditions.
          </p>

          <h2 className="text-lg font-semibold text-foreground">
            2. Services
          </h2>
          <p>
            DevStudio provides web development and digital services as
            described on this website.
          </p>

          <h2 className="text-lg font-semibold text-foreground">
            3. Intellectual Property
          </h2>
          <p>
            All content on this website is the property of DevStudio unless
            otherwise stated.
          </p>

          <h2 className="text-lg font-semibold text-foreground">
            4. Limitation of Liability
          </h2>
          <p>
            We are not liable for any indirect damages arising from the use of
            this website.
          </p>

          <h2 className="text-lg font-semibold text-foreground">
            5. Contact
          </h2>
          <p>
            For questions regarding these Terms, contact us at
            support@devstudio.com.
          </p>

        </div>
      </Container>
    </Layout>
  );
}