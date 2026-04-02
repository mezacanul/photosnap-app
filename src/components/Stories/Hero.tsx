import { cn } from "@/utils/cn";
import { getImagesBaseURL } from "@/lib/image";
import ArrowButton from "@/components/common/ArrowButton";

export default function Hero({ data }: { data: any }) {
  const imageBaseUrl = getImagesBaseURL();

  return (
    <div
      className={cn(
        "w-full flex items-center bg-cover bg-center",
        "h-[90vh] md:h-[80vh] flex-col md:flex-row"
      )}
      style={{
        backgroundImage: `url(${imageBaseUrl}/${data.image})`,
      }}
    >
      <div
        className="block md:hidden w-full h-[40vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${imageBaseUrl}/${data.image})`,
        }}
      />
      <div
        className={cn(
          "flex flex-col gap-6 items-start text-white px-content",
          "w-full md:w-[70%] xl:w-[50%]",
          "gap-3 md:gap-6",
          "bg-black md:bg-transparent",
          "h-[60vh] md:h-full justify-center"
        )}
      >
        <p className="text-5-bold">{data.subtitle}</p>
        <h1 className="text-1 mb-6">{data.title}</h1>
        <p className="text-5-regular text-zinc-400">
          {`${data.date} `}
          <b className="text-white">{`${data.author}`}</b>
        </p>
        <p className="text-5-regular text-zinc-400">
          {data.description}
        </p>
        <ArrowButton
          type="dark"
          title={data.button}
          className="text-6-regular"
        />
      </div>
    </div>
  );
}
