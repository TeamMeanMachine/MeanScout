<script lang="ts">
  import { slide } from "svelte/transition";
  import { getTeamName, isValidTeam, type Team } from "#lib";
  import Button from "#lib/components/Button.svelte";
  import { closeDialog, type DialogExports } from "#lib/dialog.ts";

  let {
    teams,
    prefilled,
    editingBulk,
    onselect,
  }: {
    teams: Team[];
    prefilled: string;
    editingBulk?: boolean;
    onselect(team: string): void;
  } = $props();

  // svelte-ignore state_referenced_locally
  let selectedTeam = $state($state.snapshot(prefilled));
  let error = $state("");

  export const { onconfirm }: DialogExports = {
    onconfirm() {
      if (error) return;

      selectedTeam = selectedTeam.trim();

      if (!selectedTeam) {
        error = "No team inputted";
        return;
      }

      if (!isValidTeam(selectedTeam)) {
        error = "Invalid team";
        return;
      }

      onselect(selectedTeam);
      closeDialog();
    },
  };
</script>

{#if editingBulk}
  <div class="flex flex-col">
    <span class="font-bold">Bulk edit entries</span>
    <span class="text-xs font-light">
      with team {prefilled}
    </span>
  </div>
{/if}

<div class="flex flex-col">
  <label class="mb-3 flex flex-col">
    <div class="flex items-end justify-between gap-x-3 truncate">
      <span>Input team</span>
      <span class="max-w-1/2 truncate text-xs font-light">{getTeamName(selectedTeam, teams)}</span>
    </div>
    <input
      bind:value={selectedTeam}
      oninput={() => {
        if (isValidTeam(selectedTeam)) error = "";
        else error = "Invalid team";
      }}
      class="bg-neutral-800 p-2 text-theme"
    />
  </label>

  {#if teams.length}
    <div class="flex flex-col gap-3">
      {#if error}
        <span class="text-sm font-bold">Error: {error}</span>
      {:else}
        <span class="text-sm">Or, select a team below</span>
      {/if}

      <div class="@container -m-1 flex max-h-100 flex-col gap-2 overflow-auto p-1">
        {#each teams as team}
          {@const selected = team.number == selectedTeam}

          <Button
            onclick={() => {
              onselect(team.number);
              closeDialog();
            }}
          >
            <div class="flex flex-col truncate">
              <span class={[selected && "font-bold underline"]}>{team.number}</span>
              <span class={["truncate text-xs", selected ? "font-bold" : "font-light"]}>
                {team.name || getTeamName(team.number, teams)}
              </span>
            </div>
          </Button>
        {:else}
          <span class="text-sm">No teams.</span>
        {/each}
      </div>
    </div>
  {:else if error}
    <span class="text-sm font-bold" transition:slide>Error: {error}</span>
  {/if}
</div>
