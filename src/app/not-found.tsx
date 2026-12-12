import type { Metadata } from "next";
import Link from "next/link";

import { Bit } from "@/components/Bit";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageTransition>
      <Bit mood="sad" className="w-36" />
      <h1 className="page-title mt-6">This page didn&apos;t build.</h1>
      <p className="lead mt-3 max-w-[44ch]">Bit checked every box on the belt and couldn&apos;t find it.</p>
      <Link href="/" className="button mt-7">
        Back to the home page
      </Link>
    </PageTransition>
  );
}
