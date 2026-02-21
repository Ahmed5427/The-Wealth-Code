import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatsBar from '@/components/StatsBar'
import WhatIsWealthCode from '@/components/WhatIsWealthCode'
import ContentPillars from '@/components/ContentPillars'
import FeaturedContent from '@/components/FeaturedContent'
import ProductSection from '@/components/ProductSection'
import Testimonials from '@/components/Testimonials'
import EmailCapture from '@/components/EmailCapture'
import About from '@/components/About'
import Platforms from '@/components/Platforms'
import Footer from '@/components/Footer'
import CustomCursor from '@/components/CustomCursor'

export default function Home() {
  return (
    <>
      {/* Custom cursor (client component, no SSR issue) */}
      <CustomCursor />

      {/* Fixed Navigation */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Stats Bar */}
        <StatsBar />

        {/* 3. What Is The Wealth Code */}
        <WhatIsWealthCode />

        {/* 4. Content Pillars */}
        <ContentPillars />

        {/* 5. Featured Content */}
        <FeaturedContent />

        {/* 6. Product Section */}
        <ProductSection />

        {/* 7. Testimonials */}
        <Testimonials />

        {/* 8. Email Capture */}
        <EmailCapture />

        {/* 9. About / Mission */}
        <About />

        {/* 10. Platforms */}
        <Platforms />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}
