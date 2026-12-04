import { MarketDashboard } from "@/components/market-dashboard";
import { loadMarketIntelligence } from "@/lib/market-data";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function DashboardPage() {
  return <MarketDashboard data={await loadMarketIntelligence()} />;
}
