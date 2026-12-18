import { PortfolioShell } from "@/components/PortfolioShell";
import { fetchGitHubPortfolioData } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const data = await fetchGitHubPortfolioData();
  return <PortfolioShell data={data} />;
}
