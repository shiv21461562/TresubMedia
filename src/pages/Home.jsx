import Hero from "../components/home/Hero";
import About from "../components/home/about";
import Ecosystem from "../components/home/Ecosystem";
import MediaBrands from "../components/home/MediaBrands";
import Events from "../components/home/Events";
import WhatWeDo from "../components/home/WhatWeDo";
import WhyChoose from "../components/home/WhyChoose";
import BusinessOpportunities from "../components/home/BusinessOpportunities";
// import CTA from "../components/home/CTA";
import WhyTresubMedia from "../components/home/WhyTresubMedia";
// import WebsiteSlider from "../components/home/WebsiteSlider";

import TresubShowcase from "../components/home/TresubShowcase";

function Home() {
  return (
    <>
      <Hero />

      {/* <WebsiteSlider /> */}
      <About />
      <TresubShowcase />

      <Ecosystem />

      <MediaBrands />

      <Events />
      <WhyTresubMedia />

      <WhatWeDo />

      <WhyChoose />

      <BusinessOpportunities />

      {/* <CTA /> */}
    </>
  );
}

export default Home;
