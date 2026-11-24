import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import PublicAlumniShowcase from "@/components/PublicAlumniShowcase";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Stats />
        <PublicAlumniShowcase />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
