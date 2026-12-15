import type { Metadata } from "next";

import { GitGraph } from "@/components/GitGraph";
import { GitHubActivity } from "@/components/GitHubActivity";
import { PageHeading } from "@/components/PageHeading";
import { PageTransition } from "@/components/PageTransition";
import { jobs, socialImage } from "@/data/portfolio";

const description = "Where Muhammad Awais has worked and what was built there, drawn as a Git history.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience", description, url: "/experience", images: [socialImage] },
  twitter: { title: "Experience", description, images: [socialImage.url] },
};

export default function ExperiencePage() {
  const [current, intern, contract] = jobs;

  return (
    <PageTransition>
      <PageHeading icon="branch" title="Experience">
        My career so far, drawn like a Git history. The main line is my degree, and each job is a branch.
      </PageHeading>
      <div className="mt-10 max-w-[48rem]">
        <GitGraph
          jobs={[current, intern, contract]}
          degree={
            <>
              <h3 className="text-xl leading-[1.9rem]">Started Computer Science at FAST-NUCES</h3>
              <p className="text-soft">2023, graduating in 2027</p>
            </>
          }
        />
      </div>
      <GitHubActivity />
    </PageTransition>
  );
}
