import Section from "@/components/common/Section";
import StoriesGrid from "@/components/Stories/StoriesGrid";
import FeaturesGrid from "@/components/Features/FeaturesGrid";
// import { useResponsive } from "@/hooks/useResponsive";
import { fetchCMSData } from "@/lib/cms";
import { getImagesBaseURL } from "@/lib/image";

export default async function Home() {
  const homeData = await fetchCMSData({
    region: "en",
    resource: "home",
  });
  const storiesData = await fetchCMSData({
    region: "en",
    resource: "stories",
  });
  const featuresData = await fetchCMSData({
    region: "en",
    resource: "features",
  });
  const { hero, about } = homeData;
  const imageBaseUrl = getImagesBaseURL();
  return (
    <>
      <Section
        title={hero.title}
        description={hero.description}
        button={hero.button}
        image={`${imageBaseUrl}/${hero.image}`}
        type="dark"
        height="h-[90vh] md:h-screen"
        direction="left"
        cols={["7fr 6fr", "8fr 5fr", "6fr 7fr"]}
        isRespCols={true}
      />
      <Section
        title={about[0].title}
        description={about[0].description}
        button={about[0].button}
        image={`${imageBaseUrl}/${about[0].image}`}
        type="light"
        // height="h-[75vh]"
        // direction="left"
        cols="7fr 6fr"
      />
      <Section
        title={about[1].title}
        description={about[1].description}
        button={about[1].button}
        image={`${imageBaseUrl}/${about[1].image}`}
        type="light"
        // height="h-[75vh]"
        direction="left"
        cols="6fr 7fr"
      />
      <StoriesGrid
        items={storiesData.items.slice(0, 4)}
        common={storiesData.common}
      />
      <FeaturesGrid
        items={featuresData.items.slice(0, 3)}
      />
    </>
  );
}
