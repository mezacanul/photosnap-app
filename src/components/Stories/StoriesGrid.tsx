import StoryCard from "./StoryCard";
import type { StoryProps } from "@/types";
import { getImagesBaseURL } from "@/lib/image";

export default function StoriesGrid({
  items,
  common,
}: {
  items: StoryProps[];
  common: any;
}) {
  const imageBaseUrl = getImagesBaseURL();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item: StoryProps) => (
        <StoryCard
          key={item.image}
          image={`${imageBaseUrl}/${item.image}`}
          title={item.title}
          author={item.author}
          common={common}
        />
      ))}
    </div>
  );
}
