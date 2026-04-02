import { cn } from "@/utils/cn";
import type { NavItem } from "@/types";
import Link from "next/link";
import MobileNav from "./MobileNav";

export default function Header({ data }: { data: any }) {
  const header = data.header;

  return (
    <div
      className={cn(
        "items-center px-container h-[5rem]",
        "flex justify-between",
        "md:grid md:grid-cols-3"
      )}
    >
      <Link href="/">
        <img
          src={"/images/logo-dark.svg"}
          className="w-[10rem] md:w-[12rem]"
          alt="Logo"
        />
      </Link>

      <div className="hidden md:grid grid-cols-3">
        {header.items.map((item: NavItem) => (
          <div
            className="flex justify-center"
            key={item.title}
          >
            <Link
              href={item.href}
              className="hover:font-bold transition-all duration-300"
            >
              {item.title}
            </Link>
          </div>
        ))}
      </div>

      <div className="hidden md:flex justify-end">
        <button
          className={cn(
            "bg-neutral-900 text-white px-10 py-2",
            "transition-all duration-300",
            "cursor-pointer hover:bg-zinc-50 hover:border-zinc-800 border-2 border-transparent hover:text-neutral-900"
          )}
        >
          {header.button}
        </button>
      </div>

      <MobileNav
        items={header.items}
        button={header.button}
      />
    </div>
  );
}
