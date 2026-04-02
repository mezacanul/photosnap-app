"use client";
import type { NavItem } from "@/types";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";
import Link from "next/link";

export default function MobileNav({
  items,
  button,
}: {
  items: NavItem[];
  button: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="block md:hidden">
      <div onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? (
          <IoMdClose size={26} />
        ) : (
          <GiHamburgerMenu size={26} />
        )}
      </div>

      {isOpen && (
        <div className="fixed left-0 top-[9vh] bg-black/50 h-screen w-full">
          <style>{`html {
                            overflow-y: hidden;
                        }`}</style>
          <div className="bg-white flex flex-col items-center justify-center gap-4 py-6 px-8">
            {items.map((item: NavItem) => (
              <Link
                href={item.href}
                key={item.title}
                onClick={() => setIsOpen(false)}
              >
                {item.title}
              </Link>
            ))}

            <div className="pt-6 w-full border-t border-neutral-400/50">
              <button className="w-full py-4 text-white bg-black">
                {button}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
