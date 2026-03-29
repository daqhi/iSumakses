import { createClient } from "@repo/supabase/server";
import HeroBanner from "./components/HeroBanner";
import Stats from "./components/Stats";
import WhatWeDo from "./components/WhatWeDo";
import Question from "./components/Question";
import { DEFAULT_HOME_CONTENT } from "../lib/constants/default-content";

export default async function Home() {
  const supabase = await createClient();

  // Parallel fetch for homepage content and site settings
  const [pageResult, siteResult] = await Promise.all([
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
      .single()
  ]);

  const pageData = pageResult.data;
  const statsData = siteResult.data;

  // Helper to extract section data with a default fallback
  const getSection = (key: string, fallback: any) => {
    const section = pageData?.sections?.find((s: any) => s.key === key);
    return section?.data || fallback;
  };

  // Prepare data for components
  const heroContent = getSection('hero', DEFAULT_HOME_CONTENT.hero);
  const whatWeDoContent = [
    getSection('what_we_do', DEFAULT_HOME_CONTENT.what_we_do),
    getSection('what_we_do_2', DEFAULT_HOME_CONTENT.what_we_do_2),
    getSection('what_we_do_3', DEFAULT_HOME_CONTENT.what_we_do_3),
  ];
  const partnersContent = getSection('partners', DEFAULT_HOME_CONTENT.partners);
  const footerCtaContent = getSection('footer_cta', DEFAULT_HOME_CONTENT.footer_cta);

  // Stats: combine global site_settings with any page-specific overrides if they exist
  // We prioritize site_settings as requested ("keep site settings stats")
  const combinedStats = statsData?.value || DEFAULT_HOME_CONTENT.stats;

  return (
    <div>
      <HeroBanner content={heroContent} />
      <Stats initialStats={combinedStats} />
      <WhatWeDo content={whatWeDoContent} />
      <Question partnersHeader={partnersContent} footerCta={footerCtaContent} />
    </div>
  );
}
