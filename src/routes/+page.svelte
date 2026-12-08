<script lang="ts">
  import {
    ArrowBigDownDashIcon,
    ArrowRightIcon,
    ChevronsLeftRightEllipsisIcon,
    DownloadIcon,
    InfoIcon,
    PlusIcon,
    SettingsIcon,
  } from "@lucide/svelte";
  import type { PageProps } from "./$types";
  import { appUpdate } from "#lib/app-update.svelte.ts";
  import Anchor from "#lib/components/Anchor.svelte";
  import Button from "#lib/components/Button.svelte";
  import Header from "#lib/components/Header.svelte";
  import RoomWidget from "#lib/components/RoomWidget.svelte";
  import { openDialog } from "#lib/dialog.ts";
  import BulkImportDialog from "#lib/dialogs/BulkImportDialog.svelte";
  import NewCompDialog from "#lib/dialogs/NewCompDialog.svelte";
  import { onlineTransfer } from "#lib/online-transfer.svelte.ts";

  let { data }: PageProps = $props();
</script>

<Header class="max-w-(--breakpoint-sm)" />

<div class="mx-auto mt-17.25 mb-3 flex w-full max-w-(--breakpoint-sm) grow flex-col gap-6 p-3">
  <div class="flex flex-col gap-2">
    <h2 class="font-bold">Comps</h2>

    {#if data.all.comps.length}
      {#each data.all.comps.toSorted((a, b) => b.modified - a.modified) as comp (comp.id)}
        <Anchor route="comp/{comp.id}">
          <div class="flex grow flex-col">
            <span>{comp.name}</span>
            <span class="text-xs font-light">{comp.id}</span>
          </div>
          <ArrowRightIcon class="text-theme" />
        </Anchor>
      {/each}
    {/if}

    <Button onclick={() => openDialog(BulkImportDialog, { existing: data.all, request: "all" })} class="relative">
      <DownloadIcon
        class={["text-theme", onlineTransfer.responsesFromClients.size ? "animate-bounce-down" : "animate-none"]}
      />
      <div class={["flex flex-col", onlineTransfer.responsesFromClients.size ? "animate-pulse" : "animate-none"]}>
        Receive
        <span class="text-xs font-light">Comps, surveys, entries</span>
      </div>
      {#if onlineTransfer.responsesFromClients.size}
        <span class="absolute top-0 left-0.5 text-xs font-bold tracking-tighter italic">
          {onlineTransfer.responsesFromClients.size}
        </span>
      {/if}
    </Button>
    <Button onclick={() => openDialog(NewCompDialog, { existing: data.all })}>
      <PlusIcon class="text-theme" />
      <div class="flex flex-col">
        Create
        <span class="text-xs font-light">
          New
          {#if data.all.comps.length}
            or duplicate
          {/if}
        </span>
      </div>
    </Button>
  </div>

  <div class="flex flex-col gap-2">
    <div class="flex flex-col">
      <h2 class="font-bold">MeanScout</h2>
      <span class="text-xs font-light">
        {import.meta.env.VITE_GIT_COMMIT_HASH}
        ({new Date(import.meta.env.VITE_GIT_COMMIT_DATE).toLocaleDateString()})
      </span>
    </div>
    {#if appUpdate.available}
      <Button onclick={() => location.reload()}>
        <ArrowBigDownDashIcon class="animate-bounce-down text-theme" />
        <div class="flex animate-pulse flex-col">
          <span>Update available!</span>
          <span class="text-xs font-light">Reload and apply update</span>
        </div>
      </Button>
    {/if}
    <Button onclick={() => openDialog(RoomWidget, {})} class="relative">
      <ChevronsLeftRightEllipsisIcon class={["text-theme", onlineTransfer.state == "connected" && "animate-pulse"]} />
      <div class="flex grow flex-col">
        {#if onlineTransfer.state == "connected"}
          View room
        {:else}
          Join a room
        {/if}
        <span class="text-xs font-light">Send data over the internet</span>
        {#if onlineTransfer.state == "connected"}
          <span class="absolute bottom-0 left-0.5 text-xs font-light tracking-tighter italic">
            {onlineTransfer.clients.length}
          </span>
        {/if}
      </div>
    </Button>
    <Anchor route="settings">
      <SettingsIcon class="text-theme" />
      <div class="flex grow flex-col">
        Settings
        <span class="text-xs font-light">App config</span>
      </div>
      <ArrowRightIcon class="text-theme" />
    </Anchor>
    <Anchor route="about">
      <InfoIcon class="text-theme" />
      <div class="flex grow flex-col">
        About
        <span class="text-xs font-light">Info, Guides</span>
      </div>
      <ArrowRightIcon class="text-theme" />
    </Anchor>
  </div>
</div>
