import { PageShell } from "../../components/layout/PageShell";
import { ContactPageClient } from "../../components/sections/contact/ContactPageClient";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Packed and Ready Travel. We're available via WhatsApp, email or our contact form.",
};

export default function ContactPage() {
  return (
    <PageShell headerVariant="solid">
      <ContactPageClient />
    </PageShell>
  );
}
