import React from "react";
import HeroSection from "../heroSection/heroSections";
import Services from "../serviceSection/serviceSection";
import About from "../aboutSection/about";
import { Play } from "lucide-react";
import Features from "../featuresSection/feature";
import Gallery from "../gallery/gallery";
import Pricing from "../pricing/pricing";
import Testimonials from "../testimonials/testimonials";
import Team from "../team/team";
import BlogSection from "../blogScetion/blog";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f6f2ef]">
    {/* Hero */}
    <HeroSection/>
    
    {/* service */}
    <Services/>

    {/* About */}
    <About/>

    {/* Banner Image */}
    <section className="relative h-[700px] overflow-hidden">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600"
        alt="Beauty"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Center Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          {/* Circular Text */}
          <div className="absolute w-36 h-36 rounded-full border border-white/30 animate-spin [animation-duration:15s]" />

          <button className="w-14 h-14 rounded-full bg-[#f26c45] flex items-center justify-center text-white shadow-lg">
            <Play size={18} fill="white" />
          </button>
        </div>
      </div>
    </section>

    {/* Features */}
    <Features/>

    {/* Team members */}
    <Team/>

    {/* Gallery */}
    <Gallery/>

    {/* pricing */}
    <Pricing/>

    {/* Testiominails */}
    <Testimonials/>

    {/* Blogs */}
    <BlogSection/>

    
    </div>
  );
};

export default Home;