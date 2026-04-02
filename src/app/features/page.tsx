import Section from "@/components/common/Section";
import FeaturesGrid from "@/components/Features/FeaturesGrid";
import Beta from "@/components/common/Beta";
import { fetchCMSData } from "@/lib/cms";
import { getImagesBaseURL } from "@/lib/image";

export default async function Features() {
  const featuresData = await fetchCMSData({
    region: "en",
    resource: "features",
  });
  const mainData = await fetchCMSData({
    region: "en",
    resource: "main",
  });
  const { hero, items } = featuresData;
  const { beta } = mainData;
  const imageBaseUrl = getImagesBaseURL();
  return (
    <>
      <Section
        title={hero.title}
        description={hero.description}
        image={[
          `${imageBaseUrl}/${hero.image.main}`,
          `${imageBaseUrl}/${hero.image.tablet}`,
          `${imageBaseUrl}/${hero.image.main}`,
        ]}
        isRespImage={true}
        direction="left"
        cols={["", "4fr 3fr", "2fr 3fr"]}
        isRespCols={true}
        height="h-[90vh] md:h-[60vh]"
      />
      <FeaturesGrid items={items} />
      <Beta data={beta} />
    </>
  );
}
