import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { SocialProof } from "@/components/SocialProof";
import { WaysToGetInvolved } from "@/components/WaysToGetInvolved";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Features />
        <SocialProof />
        <WaysToGetInvolved />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
