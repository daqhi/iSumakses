import { createStaticClient } from "@repo/supabase/static";
import HeroBanner from "./components/HeroBanner";
import Stats from "./components/Stats";
import WhatWeDo from "./components/WhatWeDo";
import Question from "./components/Question";
import RecentEvents from "./components/RecentEvents";
import FaqSection from "./components/FaqSection";
import { DEFAULT_HOME_CONTENT } from "../lib/constants/default-content";

export const revalidate = 300; // 5 minutes

export default async function Home() {
  const supabase = createStaticClient();

  // Parallel fetch for homepage content, site settings, recent events, faqs, and partners
  const [pageResult, siteResult, eventsResult, faqsResult, partnersResult] = await Promise.all([
    supabase
      .from('pages')
      .select('sections')
      .eq('slug', 'home')
      .eq('status', 'published')
      .single(),
    supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'stats')
      .single(),
    supabase
      .from('programs')
      .select('*')
      .eq('status', 'published')
      .eq('status_override', 'past')
      .order('start_date', { ascending: false })
      .limit(3),
    supabase
      .from('faqs')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true }),
    supabase
      .from('partners')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true })
  ]);

  const pageData = pageResult.data;
  const statsData = siteResult.data;
  const recentEvents = eventsResult.data || [];
  const faqs = faqsResult.data || [];
  const activePartners = partnersResult.data || [];

  const tier1Logos = activePartners
    .filter((p: any) => p.tier === 1)
    .map((p: any) => ({ src: p.logo, alt: p.name, href: p.url }));
    
  const tier2Logos = activePartners
    .filter((p: any) => p.tier === 2)
    .map((p: any) => ({ src: p.logo, alt: p.name, href: p.url }));

  // Helper to extract section data with a default fallback
  const getSection = (key: string, fallback: any) => {
    const section = pageData?.sections?.find((s: any) => s.key === key);
    return section?.data ? { ...fallback, ...section.data } : fallback;
  };

  // Prepare data for components
  const heroContent = getSection('hero', DEFAULT_HOME_CONTENT.hero);
  const statsContent = getSection('stats', DEFAULT_HOME_CONTENT.stats);
  const whatWeDoContent = [
    getSection('what_we_do', DEFAULT_HOME_CONTENT.what_we_do),
    getSection('what_we_do_2', DEFAULT_HOME_CONTENT.what_we_do_2),
    getSection('what_we_do_3', DEFAULT_HOME_CONTENT.what_we_do_3),
  ];
  const partnersContent = getSection('partners', DEFAULT_HOME_CONTENT.partners);
  const footerCtaContent = getSection('footer_cta', DEFAULT_HOME_CONTENT.footer_cta);
  const eventsHeaderContent = getSection('events_header', DEFAULT_HOME_CONTENT.events_header);

  // Stats: combine global site_settings with any page-specific overrides if they exist
  // We prioritize site_settings as requested ("keep site settings stats")
  const combinedStats = statsData?.value || DEFAULT_HOME_CONTENT.stats;

  return (
    <div>
      <HeroBanner content={heroContent} />
      <Stats initialStats={combinedStats} content={statsContent} />
      <WhatWeDo content={whatWeDoContent} />
      <RecentEvents events={recentEvents} content={eventsHeaderContent} />
      <FaqSection faqs={faqs} />
      <Question 
        partnersHeader={partnersContent} 
        footerCta={footerCtaContent} 
        tier1Logos={tier1Logos} 
        tier2Logos={tier2Logos} 
      />
    </div>
  );
}
