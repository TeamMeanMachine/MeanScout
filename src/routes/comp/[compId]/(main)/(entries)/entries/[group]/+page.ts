import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";
import type { Team } from "#lib";
import { groupEntries } from "#lib/entry.ts";

export const load: PageLoad = async (event) => {
  const data = await event.parent();
  if (!data.groupBy) {
    error(404, "No group by");
  }

  const groupedEntries = groupEntries(data.compRecord, data.surveyRecords, data.entryRecords, data.groupBy as any);

  const suggestedScouts = new Set([
    ...data.entryRecords.map((entry) => entry.scout).filter((scout) => scout !== undefined),
    ...(data.compRecord.scouts || []),
  ])
    .values()
    .toArray()
    .toSorted((a, b) => a.localeCompare(b));

  const teamSet = new Set([
    ...data.compRecord.teams.map((t) => t.number),
    ...data.matches.flatMap((m) =>
      [m.red1, m.red2, m.red3, m.blue1, m.blue2, m.blue3, ...(m.extraTeams || [])].filter((t) => t),
    ),
    ...data.entryRecords.map((e) => e.team),
  ]);

  const allTeams = [...teamSet]
    .map((team): Team => ({ number: team, name: data.compRecord.teams.find((t) => t.number == team)?.name || "" }))
    .toSorted((a, b) => a.number.localeCompare(b.number, "en", { numeric: true }));

  return { allTeams, groupedEntries, suggestedScouts };
};
