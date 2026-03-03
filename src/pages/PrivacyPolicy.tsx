import { Layout } from "@/components/Layout";
import { Container } from "@/components/ui/container";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <Container className="py-24 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

        <p className="text-muted-foreground mb-6">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-sm leading-7 text-muted-foreground">

          <h2 className="text-lg font-semibold text-foreground">
            1. Information We Collect
          </h2>
          <p>
            We collect information you provide through forms, including your
            name, email address, and project details.
          </p>

          <h2 className="text-lg font-semibold text-foreground">
            2. How We Use Information
          </h2>
          <p>
            We use your information to respond to inquiries, deliver services,
            and improve our website experience.
          </p>

          <h2 className="text-lg font-semibold text-foreground">
            3. Data Protection
          </h2>
          <p>
            We implement reasonable security measures to protect your data.
          </p>

          <h2 className="text-lg font-semibold text-foreground">
            4. Contact
          </h2>
          <p>
            For questions regarding this Privacy Policy, contact us at
            support@devstudio.com.
          </p>

        </div>
      </Container>
    </Layout>
  );
}