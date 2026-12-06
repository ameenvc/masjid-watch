import { BreakingTicker, SloganTicker } from "@/components/NewsTicker";
import { Faq } from "@/components/Faq";
import { FeaturedCases } from "@/components/FeaturedCases";
import { HeritagePreview } from "@/components/HeritagePreview";
import { Hero } from "@/components/Hero";
import { LatestUpdate } from "@/components/LatestUpdate";
import { NewsGrid } from "@/components/NewsGrid";
import { Newsletter } from "@/components/Newsletter";
import { QuoteBand } from "@/components/QuoteBand";
import { SubmitTeaser } from "@/components/SubmitTeaser";
import { VoiceCta } from "@/components/VoiceCta";
import { WhatWeDocument } from "@/components/WhatWeDocument";

export default function IndiaPage() {
  return (
    <>
      <Hero />
      <BreakingTicker />
      <LatestUpdate />
      <FeaturedCases />
      <SloganTicker />
      <QuoteBand />
      <HeritagePreview />
      <WhatWeDocument />
      <Faq />
      <NewsGrid />
      <SubmitTeaser />
      <VoiceCta />
      <Newsletter />
    </>
  );
}
