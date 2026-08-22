import { Landing } from "@/components/landing/Landing";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Landing />
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
