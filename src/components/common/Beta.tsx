import { cn } from "@/utils/cn";
import { getImagesBaseURL } from "@/lib/image";
import ArrowButton from "./ArrowButton";

export default function Beta({ data }: { data: any }) {
  const imageBaseUrl = getImagesBaseURL();
  return (
    <div
      style={{
        backgroundImage: `url(${imageBaseUrl}/${data.image})`,
      }}
      className={cn(
        "bg-cover bg-center",
        "py-[4rem] px-container flex justify-between items-center",
        "flex-col md:flex-row gap-10 md:gap-0",
        "text-white"
      )}
    >
      <h1 className="text-2 w-full md:w-[60%] lg:w-[30%]">
        {data.title}
      </h1>
      <div className="w-full md:w-auto">
        <ArrowButton
          type="dark"
          title={data.button}
          hover="underline"
          className="text-6-regular"
        />
      </div>
    </div>
  );
}
