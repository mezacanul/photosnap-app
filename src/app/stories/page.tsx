import Hero from "@/components/Stories/Hero";
import StoriesGrid from "@/components/Stories/StoriesGrid";
import { fetchCMSData } from "@/lib/cms";

export default async function Stories() {
  const storiesData = await fetchCMSData({
    region: "en",
    resource: "stories",
  });

  return (
    <>
      <Hero data={storiesData.hero} />
      <StoriesGrid
        items={storiesData.items}
        common={storiesData.common}
      />
    </>
  );
}
