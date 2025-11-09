import Hero from "../components/landing/Hero"
import Features from "../components/landing/Features"
import WhyUs from "../components/landing/WhyUs"
import Testimonials from "../components/landing/Testimonials"
import Footer from "../components/landing/Footer"

export default function LandingPage() {
  return (
    <div className="text-white min-h-screen children:mb-10">
      <Hero />
      <Features />
      <WhyUs />
      <Testimonials />
      <Footer />
    </div>
  );
}
