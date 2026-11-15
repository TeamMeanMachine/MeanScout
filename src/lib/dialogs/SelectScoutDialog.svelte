<script lang="ts">
  import { slide } from "svelte/transition";
  import Button from "#lib/components/Button.svelte";
  import { closeDialog, type DialogExports } from "#lib/dialog.ts";

  let {
    scouts,
    prefilled,
    prefilledTeam,
    editingBulk,
    onselect,
  }: {
    scouts: string[];
    prefilled: string;
    prefilledTeam: string;
    editingBulk?: boolean;
    onselect(scout: string, scoutTeam: string): void;
  } = $props();

  // svelte-ignore state_referenced_locally
  let selectedScout = $state($state.snapshot(prefilled));
  // svelte-ignore state_referenced_locally
  let selectedScoutTeam = $state($state.snapshot(prefilledTeam));
  let error = $state("");

  export const { onconfirm }: DialogExports = {
    onconfirm() {
      if (error) return;

      selectedScout = selectedScout.trim();

      if (!editingBulk && !selectedScout) {
        error = "No name inputted";
        return;
      }

      onselect(selectedScout, selectedScoutTeam);
      closeDialog();
    },
  };
</script>

{#if editingBulk}
  <div class="flex flex-col">
    <span class="font-bold">Bulk edit entries</span>
    <span class="text-xs font-light">
      with scout "{prefilled || "No name"}" {prefilledTeam ? `(${prefilledTeam})` : ""}
    </span>
  </div>
{/if}

<div class="flex flex-col">
  <div class="mb-3 flex gap-2">
    <label class="flex grow flex-col">
      <span>Input {editingBulk ? "name" : "your name"}</span>
      <input
        bind:value={selectedScout}
        oninput={() => {
          if (!editingBulk && !selectedScout) error = "No name inputted";
          else error = "";
        }}
        class="w-full bg-neutral-800 p-2 text-theme"
      />
    </label>
    <label class="flex shrink flex-col">
      {editingBulk ? "Team" : "Your team"}
      <input bind:value={selectedScoutTeam} class="w-24 bg-neutral-800 p-2 text-theme" />
    </label>
  </div>

  {#if scouts.length}
    <div class="flex flex-col gap-3">
      {#if error}
        <span class="text-sm font-bold">Error: {error}</span>
      {:else}
        <span class="text-sm">Or, select {editingBulk ? "name" : "your name"} below</span>
      {/if}

      <div class="@container -m-1 flex max-h-100 flex-col gap-2 overflow-auto p-1">
        {#each scouts as scout}
          {@const selected = scout == selectedScout}

          <Button
            onclick={() => {
              selectedScout = scout;
            }}
          >
            <div class="flex flex-col">
              <span class={[selected && "font-bold underline"]}>{scout}</span>
            </div>
          </Button>
        {/each}
      </div>
    </div>
  {:else if error}
    <span class="text-sm font-bold" transition:slide>Error: {error}</span>
  {/if}
</div>
