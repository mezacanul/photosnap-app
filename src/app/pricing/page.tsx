import Section from "@/components/common/Section";
import Beta from "@/components/common/Beta";
import CompareTable from "@/components/Pricing/CompareTable";
import TierOptions from "@/components/Pricing/TierOptions";
import { fetchCMSData } from "@/lib/cms";
import { getImagesBaseURL } from "@/lib/image";

export default async function Pricing() {
  const imageBaseUrl = getImagesBaseURL();
  const mainData = await fetchCMSData({
    region: "en",
    resource: "main",
  });
  const pricingData = await fetchCMSData({
    region: "en",
    resource: "pricing",
  });
  return (
    <>
      <Section
        title={pricingData.hero.title}
        description={pricingData.hero.description}
        image={`${imageBaseUrl}/${pricingData.hero.image}`}
        direction="left"
        cols={["", "4fr 3fr", "2fr 3fr"]}
        isRespCols={true}
        height="h-[90vh] md:h-[60vh]"
      />
      <div className="flex flex-col gap-[6rem] px-container py-[6rem]">
        <TierOptions
          items={pricingData.options.items}
          data={pricingData.options}
        />
        <CompareTable tableData={pricingData.compare} />
      </div>
      <Beta data={mainData.beta} />
    </>
  );
}
