---
title: Set up the EP-1320 Medieval, and what works differently
summary: EP-1320 pads need a MIDI channel and note before Best Friend can see them pressed, edits stop playback, factory samples are read-only, and there is no Song mode, Performance mode, or user-created multi-samples.
section: Getting started
order: 7
question: What works differently in Best Friend on the EP-1320?
devices: [ep-1320]
updated: 2026-12-28
---

Most of Best Friend works the same on the EP-1320 Medieval as on the other EPs. A few things don't,
because the hardware works differently.

## Set up the hardware pads

EP-1320 pads don't send MIDI notes by default, so Best Friend can't see you press them until each has
a MIDI channel and note. Set them in bulk from the [pad grid](/docs/see-a-bank-of-pads):

1. Open the pad grid and choose a group.
2. Enter **Select Mode**, then tap **Select All**.
3. Tap **Pad Settings** and set a MIDI channel.
4. Turn on **Assign MIDI notes** and choose the **Teenage Engineering** template.
5. Tap **Apply**.
6. Repeat for each group.

Every pad can share one channel. The template gives each pad its own note, so Best Friend can tell
them apart. **Select All** leaves out empty pads, so repeat this after filling one.

**Only assign One Shots** skips Key and Legato pads. Turning it off includes them, but shifts what
KEYS plays on those pads. Give Key and Legato pads their own MIDI channels instead.

### What the setup turns on

- Pads flash in the pad grid as you finger drum.
- Pressing pads on the hardware works in Select Mode, Copy Mode, and
  [Chop Mode](/docs/chop-a-sample-across-pads).
- Dashed notes appear in Scenes [as you record](/docs/watch-notes-as-you-record).
- Pressing a pad assigns a drum lane in a [MIDI pattern](/docs/import-midi-patterns).

Tapping pads in the app works without any setup.

## Playback stops when you edit

Playback stops when you change pads, settings, or Scenes in Best Friend. This is a firmware
limitation that the EP-133 and EP-40 don't have. There is no risk to your EP-1320: it only interrupts
playback.

For the same reason, Performance mode isn't available.

## Factory samples

The [Samples tab](/docs/organise-your-samples) follows the EP-1320's own groups: **Perx**,
**Phrasi**, **Instrum**, **Solus**, **Sonum**, and **Aperto 1–5**.

Built-in sounds show a lock next to their name. The hardware won't let them change, so they can't be
edited, renamed, moved, or deleted. You can still play them, load them to a pad, share them, and
duplicate them to another slot to make an editable copy. Factory multi-samples can't be duplicated.

When you [make a backup](/docs/back-up-and-restore), you choose which factory samples it includes.

## Not available on the EP-1320

- **User-created multi-samples.** The EP-1320 plays its factory multi-samples, but Teenage
  Engineering has confirmed it doesn't support user-created ones. Best Friend can't create, edit, or
  duplicate multi-samples on it.
- **Song mode.** The EP-1320 can't chain scenes, so Best Friend shows and bounces Scenes only.
- **Performance mode.** Its effects are pad changes, which stop playback.
- **USB Input Monitoring.** There is no [code 511](/docs/midi-clock-and-system-codes), so USB audio
  can't be routed back to the EP-1320.

## Related

- [Connect your EP](/docs/connect-your-ep)
- [See every pad in a bank at once](/docs/see-a-bank-of-pads)
- [Move, share, and delete samples in bulk](/docs/organise-your-samples)
- [Back up and restore your EP](/docs/back-up-and-restore)
- [Best Friend for the EP-1320 Medieval](/ep-1320)
