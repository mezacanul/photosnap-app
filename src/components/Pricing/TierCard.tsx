"use client";
import { usePricingPeriod } from "@/store";
import type { TierProps } from "@/types";
import { cn } from "@/utils/cn";
// import { useResponsive } from "@/hooks/useResponsive";
import Button from "@/components/common/Button";

export default function TierCard({
  item,
  data,
}: {
  item: TierProps;
  data: any;
}) {
  const { price } = item;
  const { periodSuffix, button } = data;
  const { period: selectedPeriod } = usePricingPeriod();
  const isHighlited = item.title === "Pro";

  const cns = {
    cardContainer: cn(
      isHighlited
        ? "bg-black py-15 lg:py-25 text-white"
        : "bg-zinc-200/50 py-15 text-black",
      "flex md:grid lg:flex flex-col px-10 items-center justify-center gap-[2.7rem]",
      "grid-cols-3 md:grid-cols-[3fr_1fr] lg:grid-cols-3"
    ),
    innerContainer: cn(
      "flex flex-col items-center justify-center"
    ),
  };
  return (
    <div className={cns.cardContainer}>
      <div
        className={cn(
          cns.innerContainer,
          "md:items-start lg:items-center"
        )}
      >
        <h1 className="text-3 mb-4">{item.title}</h1>
        <p
          className={cn(
            "text-4-regular text-center md:text-left lg:text-center",
            "w-full md:w-[70%] lg:w-full",
            isHighlited
              ? "text-neutral-400"
              : "text-neutral-500"
          )}
        >
          {item.description}
        </p>
      </div>
      <div
        className={cn(
          cns.innerContainer,
          "md:items-end lg:items-center"
        )}
      >
        <h1 className="text-2">
          {selectedPeriod === "Monthly"
            ? price.monthly
            : price.yearly}
        </h1>
        <p
          className={
            isHighlited
              ? "text-neutral-400"
              : "text-neutral-500"
          }
        >
          {selectedPeriod === "Monthly"
            ? periodSuffix.month
            : periodSuffix.year}
        </p>
      </div>
      <div className="w-full md:w-[60%] lg:w-full">
        <Button
          text={button}
          type={isHighlited ? "light" : "dark"}
        />
      </div>
    </div>
  );
}
