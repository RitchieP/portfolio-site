"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiOutlineMail } from "react-icons/hi";

export default function SiteHeader() {
  const pathname = usePathname();

  // /beyond-the-code renders its own matte-black navigation bar.
  if (pathname?.startsWith("/beyond-the-code")) {
    return null;
  }

  return (
    <header>
      <div className="flex items-center justify-between p-5">
        <Link
          href="/"
          className="text-2xl font-[family-name:var(--font-titillium-web-bold)]"
        >
          RitchieP
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/beyond-the-code"
            className="text-base font-[family-name:var(--font-titillium-web-semi-bold)] hover:text-secondary transition-colors"
          >
            Beyond the Code
          </Link>
          <a href="mailto:ritchiepoh@gmail.com" aria-label="Email Ritchie">
            <HiOutlineMail className="size-7" />
          </a>
        </div>
      </div>
      <hr className="h-0.5 bg-unhighlighted border-0" />
    </header>
  );
}
