"use client";

import { useState } from "react";
import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export type NavSubItem = {
  label: string;
  description: string;
  icon: React.ElementType;
  href?: string;
};

export type NavSubMenu = {
  title: string;
  items: NavSubItem[];
};

export type NavItem = {
  id: number;
  label: string;
  subMenus?: NavSubMenu[];
  link?: string;
  footer?: {
    label: string;
    description?: string;
    href: string;
  };
};

export type Props = {
  navItems: NavItem[];
  className?: string;
  isNavbarEmbed?: boolean;
  onItemClick?: () => void;
};

export function DropdownNavigation({
  navItems,
  className,
  isNavbarEmbed = false,
  onItemClick,
}: Props) {
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [isHover, setIsHover] = useState<number | null>(null);

  const handleHover = (menuLabel: string | null) => {
    setOpenMenu(menuLabel);
  };

  const navContent = (
    <ul className="relative flex items-center shrink-0 space-x-0">
      {navItems.map((navItem) => (
        <li
          key={navItem.label}
          className="relative shrink-0"
          onMouseEnter={() => handleHover(navItem.label)}
          onMouseLeave={() => handleHover(null)}
        >
          {navItem.link ? (
            <Link
              href={navItem.link}
              onClick={() => {
                setOpenMenu(null);
                if (onItemClick) onItemClick();
              }}
              className="text-[13px] xl:text-[13.5px] font-medium py-1.5 px-2.5 sm:px-3 xl:px-3.5 flex cursor-pointer group transition-colors duration-300 items-center justify-center gap-1 text-neutral-700 hover:text-[#0A0A0C] relative rounded-full whitespace-nowrap shrink-0 select-none"
              onMouseEnter={() => setIsHover(navItem.id)}
              onMouseLeave={() => setIsHover(null)}
            >
              <span className="relative z-10 whitespace-nowrap">{navItem.label}</span>
              {navItem.subMenus && (
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 relative z-10 text-neutral-500 group-hover:text-neutral-900 group-hover:rotate-180 duration-300 transition-transform ${
                    openMenu === navItem.label ? "rotate-180 text-neutral-900" : ""
                  }`}
                />
              )}
              {(isHover === navItem.id || openMenu === navItem.label) && (
                <motion.div
                  layoutId="hover-bg"
                  className="absolute inset-0 size-full bg-neutral-900/5 rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </Link>
          ) : (
            <button
              type="button"
              className="text-[13px] xl:text-[13.5px] font-medium py-1.5 px-2.5 sm:px-3 xl:px-3.5 flex cursor-pointer group transition-colors duration-300 items-center justify-center gap-1 text-neutral-700 hover:text-[#0A0A0C] relative rounded-full whitespace-nowrap shrink-0 select-none"
              onMouseEnter={() => setIsHover(navItem.id)}
              onMouseLeave={() => setIsHover(null)}
            >
              <span className="relative z-10 whitespace-nowrap">{navItem.label}</span>
              {navItem.subMenus && (
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 relative z-10 text-neutral-500 group-hover:text-neutral-900 group-hover:rotate-180 duration-300 transition-transform ${
                    openMenu === navItem.label ? "rotate-180 text-neutral-900" : ""
                  }`}
                />
              )}
              {(isHover === navItem.id || openMenu === navItem.label) && (
                <motion.div
                  layoutId="hover-bg"
                  className="absolute inset-0 size-full bg-neutral-900/5 rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          )}

          <AnimatePresence>
            {openMenu === navItem.label && navItem.subMenus && (
              <div className="w-auto absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50">
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="bg-white/95 backdrop-blur-2xl border border-black/10 p-5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.14)] w-max rounded-3xl"
                  layoutId="menu"
                >
                  <div className="w-fit shrink-0 flex space-x-8 overflow-hidden">
                    {navItem.subMenus.map((sub) => (
                      <motion.div layout className="w-full min-w-[210px]" key={sub.title}>
                        <h3 className="mb-3.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-600">
                          {sub.title}
                        </h3>
                        <ul className="space-y-3.5">
                          {sub.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <li key={item.label}>
                                <Link
                                  href={item.href || "#"}
                                  onClick={() => {
                                    setOpenMenu(null);
                                    if (onItemClick) onItemClick();
                                  }}
                                  className="flex items-start space-x-3 group p-1.5 rounded-xl hover:bg-neutral-100/70 transition-all duration-200"
                                >
                                  <div className="border border-neutral-200/80 bg-neutral-50/80 text-[#0A0A0C] rounded-xl flex items-center justify-center size-9 shrink-0 group-hover:bg-[#0A0A0C] group-hover:text-white group-hover:border-[#0A0A0C] transition-all duration-300 shadow-2xs">
                                    <Icon className="h-4 w-4 flex-none" />
                                  </div>
                                  <div className="leading-5 w-max">
                                    <p className="text-[13.5px] font-semibold text-[#0A0A0C] shrink-0 group-hover:text-black">
                                      {item.label}
                                    </p>
                                    <p className="text-[11.5px] text-neutral-500 shrink-0 group-hover:text-neutral-700 transition-colors duration-200 max-w-[220px]">
                                      {item.description}
                                    </p>
                                  </div>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    ))}
                  </div>

                  {navItem.footer && (
                    <div className="mt-4 pt-3.5 border-t border-black/[0.06] flex items-center justify-between gap-4">
                      <span className="text-[11.5px] text-neutral-500 font-medium">
                        {navItem.footer.description || "Looking for custom architecture?"}
                      </span>
                      <Link
                        href={navItem.footer.href}
                        onClick={() => {
                          setOpenMenu(null);
                          if (onItemClick) onItemClick();
                        }}
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0A0A0C] hover:text-amber-600 transition-colors group/foot"
                      >
                        <span>{navItem.footer.label}</span>
                        <ChevronDown className="w-3.5 h-3.5 -rotate-90 transition-transform duration-200 group-hover/foot:translate-x-0.5" />
                      </Link>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );

  if (isNavbarEmbed) {
    return (
      <div className={`relative ${className || ""}`}>
        {navContent}
      </div>
    );
  }

  return (
    <main
      className={`relative w-full min-h-screen flex items-start md:items-center justify-center px-4 py-10 ${
        className || ""
      }`}
    >
      <div className="relative gap-5 flex flex-col items-center justify-center">
        {navContent}
      </div>
    </main>
  );
}

export default DropdownNavigation;
