import LeagueConsole from "./LeagueConsole";

export const metadata = { title: "League Admin" };

export default async function LeagueAdminPage({ params }) {
  const { leagueId } = await params;
  return <LeagueConsole leagueId={leagueId} />;
}
