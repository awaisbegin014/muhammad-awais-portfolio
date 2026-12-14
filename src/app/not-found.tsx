import type { Metadata } from "next";
import Link from "next/link";

import { PageTransition } from "@/components/PageTransition";
import { PixelIcon } from "@/components/PixelIcon";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageTransition>
      <PixelIcon name="magnifier" className="size-16" />
      <h1 className="page-title mt-6">Page not found</h1>
      <p className="lead mt-3 max-w-[44ch]">The address may have changed, or the page never existed.</p>
      <Link href="/" className="button mt-7">
        Back to the home page
      </Link>
    </PageTransition>
  );
}
