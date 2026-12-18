"use client";

import React from "react";
import { ContactFooter } from "@/components/ContactFooter";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { GitHubSection } from "@/components/GitHubSection";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { TechStack } from "@/components/TechStack";
import type { PortfolioData } from "@/types/portfolio";

export function PortfolioShell({ data }: { data: PortfolioData }) {
  const latestPushDate =
    data.projects[0]?.pushedAt || data.profile.created_at;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar />
      <main>
        <Hero
          profile={data.profile}
          repoCount={data.projects.length}
          aggregatedLanguages={data.aggregatedLanguages}
          latestPushDate={latestPushDate}
        />
        <FeaturedProjects projects={data.projects} />
        <GitHubSection
          projects={data.projects}
          aggregatedLanguages={data.aggregatedLanguages}
          source={data.source}
        />
        <TechStack />
      </main>
      <ContactFooter />
    </div>
  );
}
