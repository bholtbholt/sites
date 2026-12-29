---
title: Best Friend's App Settings
summary: Theme, Library sort order, Large Scenes Grid, keep screen awake, the sample cache, audio inputs, the default import folder, backup names, walkthroughs, and resetting preferences.
section: Getting started
order: 5
question: Where are the settings in Best Friend?
devices: [ep-133, ep-40, ep-1320]
updated: 2026-12-28
---

App Settings holds the app-wide options that mostly work in the background.

## Open App Settings

On iPhone, tap the **Library** tab twice. On iPad and Mac, choose **Settings** in the sidebar. On
Android, tap **Settings** in the bottom bar.

## Theme

Choose from four themes: **Apple System**, **EP-133**, **EP-1320**, and **EP-40**. By default,
Best Friend uses the theme that matches the EP you connect. Every theme has light, dark, and
high-contrast variants that follow your device.

On Android the choices are **Auto**, **System**, **EP-133**, **EP-1320**, and **EP-40**. Auto
matches the EP you connect, and each theme has light and dark variants that follow your phone.

The themes are purely aesthetic. Nothing else changes.

## List sort order

Set the order of Library items: **Newest**, **Oldest**, **Ascending A–Z**, or **Descending Z–A**. On
Android it applies to Bank Snapshots and Backups.

## Follow active pad

Scroll the [Samples list](/docs/organise-your-samples) to the pad your EP is playing.

## Large Scenes Grid

Make rows in the [Scenes](/docs/edit-notes-in-scenes) piano roll 50% taller so notes are easier to
tap. Applies to the Notes, Fader, and Pitch tabs. Horizontal zoom works as before.

## Keep screen awake

Stop your iPhone or iPad from locking while Best Friend is open. Not shown on Mac.

## Storage and cache

EP samplers move all their data over MIDI SysEx, at a maximum of roughly 31 kB/s. To stay fast and
stable, Best Friend caches everything it reads and works from the cache instead of the hardware.

The cache builds itself whenever Best Friend meets a sample it has not seen. To get the benefit
straight away, build it ahead of time:

- The **project cache** loads only the samples on the current project's pads, and finishes
  quickly.
- The **sample cache** loads every sample on the device. It takes around 10–15 minutes, depending
  on how many samples you have, and can be stopped at any time with no risk or loss.

The cache invalidates itself, but it can occasionally go stale. A waveform that does not update, or
a name that will not change, is likely a caching issue — please email
[bugs@epbf.app](mailto:bugs@epbf.app). If it persists, clear the cache, then rebuild it or let it
rebuild on demand.

Remaining memory on the EP is shown here too.

## Audio inputs

The input used for [real-time capture](/docs/bounce-stems-to-your-daw) and
[recording samples](/docs/record-or-import-a-sample). Every available connection is listed, and your
choice is remembered. Pick your EP explicitly if a capture sounds wrong.

## Default import path

File imports take a bulk selection, and iOS does not let apps remember the folder for one — the
picker opens in its own default every time. Set a starting folder here if that gets in your way.
Apple devices only.

## Backup name format

Choose how your [backups](/docs/back-up-and-restore) are named when you share them. The default
matches the official EP Sample Tool.

1. Tap the field, then tap a tag to add it.
2. Type any text you like between the tags.
3. Check the example below the field.

To remove a tag, tap it and press delete.

| Tag               | What it adds                                                   |
| ----------------- | -------------------------------------------------------------- |
| YYYY, MM, MMM, DD | The date of the backup. MM is the month's number, MMM its name |
| EP                | The model of your hardware                                     |
| PROJECT           | The project number. System backups leave it out                |
| NAME              | The backup's note                                              |
| SERIAL            | Your hardware's serial number                                  |

Tap **Use EP Sample Tool format** to go back to the default.

## Replay the walkthroughs

Tap **Replay onboarding tutorial** to see every walkthrough again. Each one shows the next time you
open its screen. Your other preferences stay as they are.

## Reset preferences

Reset theme, sort order, import path, backup name format, and the onboarding walkthroughs to their
install defaults. Your Library, samples, and cache are kept.

## Related

- [Search and organise your Library](/docs/library-search-and-organise)
- [Record or import a sample](/docs/record-or-import-a-sample)
- [Fix common problems](/docs/troubleshooting)
