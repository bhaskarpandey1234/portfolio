import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioPage } from "@/components/portfolio/portfolio-page";
import { NODE_PROFILE_KEY, nodeProfile } from "@/components/portfolio/node-profile";
import { FASTAPI_PROFILE_KEY, fastApiProfile } from "@/components/portfolio/fastapi-profile";
import type { PortfolioProfile } from "@/components/portfolio/portfolio-types";
import { PRIVATE_PROFILE_KEY, springBootProfile } from "@/components/portfolio/spring-boot-profile";

const profilesByKey: Record<string, PortfolioProfile> = {
  [PRIVATE_PROFILE_KEY]: springBootProfile,
  [NODE_PROFILE_KEY]: nodeProfile,
  [FASTAPI_PROFILE_KEY]: fastApiProfile,
};

export function generateStaticParams() {
  return Object.keys(profilesByKey).map((accessKey) => ({ accessKey }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ accessKey: string }>;
}): Promise<Metadata> {
  const { accessKey } = await params;
  const profile = profilesByKey[accessKey];

  if (!profile) {
    return { robots: { index: false, follow: false } };
  }

  return {
    title: profile.metadata.title,
    description: profile.metadata.description,
    robots: { index: false, follow: false },
  };
}

export default async function PrivateProfilePage({
  params,
}: {
  params: Promise<{ accessKey: string }>;
}) {
  const { accessKey } = await params;

  const profile = profilesByKey[accessKey];

  if (!profile) {
    notFound();
  }

  return <PortfolioPage profile={profile} />;
}
