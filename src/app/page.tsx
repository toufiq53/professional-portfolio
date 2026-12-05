import { BackgroundGlow } from '@/components/ui/BackgroundGlow';
import { Navbar } from '@/components/navbar/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/about/AboutSection';
import { ToolkitSection } from '@/components/toolkit/ToolkitSection';
import { PortfolioSection } from '@/components/portfolio/PortfolioSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { Footer } from '@/components/footer/Footer';
// import { CustomCursor } from '@/components/ui/CustomCursor';

export default function Home() {
  return (
    <>
      {/* Dynamic Ambient Background Glow Elements */}
      <BackgroundGlow />
<div className="relative z-10">


    {/* <CustomCursor/> */}
      {/* Main Header / Navigation */}
      <Navbar />

      {/* Main Content Sections Container */}
      <main className=" max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Hero Section */}
    
          <HeroSection />
   
        {/* About Section */}
        <AboutSection />

        {/* Toolkit / Technologies Section */}
        <ToolkitSection />

        {/* Featured Projects Portfolio Section */}
        <PortfolioSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Main Footer */}
      <Footer /></div>
    </>
  );
}
