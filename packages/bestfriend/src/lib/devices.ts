import { site } from './site';

export type FaqItem = { q: string; a: string };

export type Device = {
	slug: string;
	name: string;
	sub: string;
	/** 'EP-133 K.O. II' — the form people actually search for. */
	full: string;
	/** Teenage Engineering's own product page. Used as `sameAs` on the hardware schema
	 *  node, which is how an answer engine ties our Product node to the real device. */
	productUrl: string;
	/** Shown on the device page under the h1, and as the meta description. */
	description: string;
	intro: string;
	/** Device-specific first. These are what stop the page being a copy of the others. */
	highlights: readonly { title: string; body: string }[];
	faq: readonly FaqItem[];
};

// Shared answers. Repeated verbatim across devices on purpose: each device page has to
// stand alone as an answer to "what cable do I need for my EP-40", and a crawler that
// only ever sees one of these pages should still get the whole answer.
const cableAnswer = (full: string) =>
	`Use a USB-C to USB-C data cable to connect your ${full} to your phone, tablet, or Mac. Charge-only cables will not work. On a Lightning iPhone or iPad, use an MFi-certified Lightning to USB adapter together with a USB-IF certified USB-A to USB-C cable. On Android, your device needs USB OTG support.`;

const backupAnswer = (full: string) =>
	`Yes. Best Friend can take a Bank Snapshot of a single bank, back up the project you are working on, or back up the entire system on your ${full}. Every backup is named and dated, and any of them can be loaded back in one tap. You can preview a backup's audio before restoring it, pull a single project back out of a full system backup, and on Apple devices iCloud keeps everything in sync across your iPhone, iPad, and Mac.`;

const bounceAnswer = (full: string, source = 'a Scene or an entire Song') =>
	`Yes. Best Friend bounces multi-track audio stems of ${source} directly off your ${full}. Every one of the 48 pads is isolated using the real samples and pad data rather than AI separation, with fader automation included. Export all 48 individually, as group mixdowns, or as a stereo mixdown, plus the MIDI data, then open them in your DAW. To keep effects, Automatic Capture records the mix, each group, and every pad in real time.`;

const osAnswer = (full: string) =>
	`Best Friend requires iOS ${site.minOs}, iPadOS ${site.minOs}, or macOS ${site.minOs} or later, or Android ${site.minAndroid} or later. A Mac needs Apple silicon (M1 or later). Your ${full} itself needs no update — the app talks to it over USB.`;

export const devices: readonly Device[] = [
	{
		slug: 'ep-133',
		name: 'EP-133',
		sub: 'K.O. II',
		full: 'EP-133 K.O. II',
		productUrl: 'https://teenage.engineering/products/ep-133',
		description:
			'Best Friend is the unrivalled companion app for the Teenage Engineering EP-133 K.O. II. Edit every pad setting, see a whole bank at once, split stems, and take Bank Snapshots from iPhone, iPad, Mac, or Android.',
		intro:
			'The EP-133 K.O. II gives you twelve pads and a 3-char display. Best Friend gives you the rest of the screen: every pad setting laid out at once, a full sample editor, and backups you can actually recall.',
		highlights: [
			{
				title: 'Bounce real EP-133 stems',
				body: 'Export multi-track audio stems of a Scene or Song straight off the EP-133. All 48 pads come out isolated from the real samples and pad data — not AI separation — with fader automation included. Take them as individual stems, group mixdowns, or a stereo mixdown, along with the MIDI, and open the lot in your DAW. Or turn on Automatic Capture to record the mix, each group, and every pad in real time, effects included.',
			},
			{
				title: 'See and edit a whole EP-133 Scene',
				body: 'Every sequenced note across every bank in a Scene or Song on one timeline, with the fader automation lanes underneath and the playhead following as it plays. Then edit it: move and lengthen notes, step sequence a pad, draw automation, and arrange the Song, before committing it to the EP-133.',
			},
			{
				title: 'Play the EP-133 from a keyboard',
				body: 'A velocity-sensitive keyboard with major, minor, suspended, and diminished triads at the press of a button, 6th, 7th, and 9th extensions, custom chords saved to any button, up to three split zones, and an arpeggiator synced to the EP-133 clock.',
			},
			{
				title: 'Every EP-133 pad setting on one screen',
				body: 'Trim, attack and release, volume, pitch, pan, play mode, time-stretch, and MIDI channel — visible and editable together, with the waveform above them, all with hardware control. No menu diving on the hardware necessary.',
			},
			{
				title: 'See a whole EP-133 bank at once',
				body: 'Every pad in the group as a grid of waveforms and names, laid out the way the hardware is. Move through A, B, C, and D without losing your place.',
			},
			{
				title: 'A Library for everything you save',
				body: 'Bank Snapshots, project and system backups, and your bounces arranged together. Arrange a bank on the EP-133, snapshot it, and recall it later — even on a different EP. Preview a backup before restoring it, pull a project out of a system backup, and let iCloud sync all of it across your Apple devices.',
			},
			{
				title: 'Performance effects per pad',
				body: 'Toggle mute, pitch up, pitch down, and reverse on individual EP-133 pads while the whole bank stays in view.',
			},
			{
				title: 'A real sample editor',
				body: 'Crop, normalize, reverse, repitch, flatten stereo to mono, and change sample rate. Then stack three-band EQ, 1176-style compression, distortion and saturation, Small Stone phaser, Juno chorus, tremolo, delay, and reverb.',
			},
			{
				title: 'Stems',
				body: 'Split any sample into isolated drums, bass, vocals, guitar, and instruments, then remix the levels or mute a track before it hits an EP-133 pad.',
			},
		],
		faq: [
			{
				q: 'Does Best Friend work with the Teenage Engineering EP-133 K.O. II?',
				a: 'Yes. The EP-133 K.O. II is fully supported, including the pad editor, whole-bank view, performance effects, sample library, stem splitting, and Bank Snapshots. Best Friend also ships an EP-133 theme in both light and dark mode.',
			},
			{
				q: 'What cable do I need to connect an EP-133 to an iPhone or Android phone?',
				a: cableAnswer('EP-133 K.O. II'),
			},
			{ q: 'Can I back up my EP-133 K.O. II?', a: backupAnswer('EP-133 K.O. II') },
			{
				q: 'Can I export audio stems from my EP-133 K.O. II?',
				a: bounceAnswer('EP-133 K.O. II'),
			},
			{
				q: 'Can I get samples onto the EP-133 in bulk?',
				a: 'Yes. Import samples from Files or pull audio straight out of a video, then select as many as you like and move, share, or delete them in one pass. You can also drag and drop to reorder samples or reassign pads across the project.',
			},
			{
				q: 'Can I build multi-samples on the EP-133?',
				a: 'No. User-created multi-samples are supported on the EP-40 only. On the EP-133, Best Friend covers pad editing, the whole-bank view, the full sample editor, stems, and backups.',
			},
			{ q: 'What do I need to run Best Friend?', a: osAnswer('EP-133 K.O. II') },
		],
	},
	{
		slug: 'ep-40',
		name: 'EP-40',
		sub: 'Riddim',
		full: 'EP-40 Riddim',
		productUrl: 'https://teenage.engineering/products/ep-40',
		description:
			'Best Friend is the unrivalled companion app for the Teenage Engineering EP-40 Riddim. Build multi-samples, reach the Supertone settings, edit pads, and back up your projects from iPhone, iPad, Mac, or Android.',
		intro:
			'The EP-40 Riddim has depth the hardware cannot show you all at once — Supertone, multi-samples, per-pad detail. Best Friend puts it all on screen and gives you a real editor to feed it.',
		highlights: [
			{
				title: 'Supertone settings, exposed',
				body: 'Each EP-40 Supertone pad shows its two synth values alongside the rest of the pad parameters, following the hardware knobs as you turn them, instead of hiding behind hardware menus.',
			},
			{
				title: 'Build and edit multi-samples',
				body: 'Layer samples into one playable instrument on the EP-40. Set the length, crop and loop each layer, preview it, then save the whole thing as a single waveform. Come back later and edit one layer without rebuilding the rest.',
			},
			{
				title: 'Bounce real EP-40 stems',
				body: 'Export multi-track audio stems of a Scene or Song straight off the EP-40. All 48 pads come out isolated from the real samples and pad data — not AI separation — with fader automation included. Take individual stems, group mixdowns, a stereo mixdown, and the MIDI, then mix it in your DAW. Or turn on Automatic Capture to record the mix, each group, and every pad in real time, Supertones and effects included.',
			},
			{
				title: 'See and edit a whole EP-40 Scene',
				body: 'Every sequenced note across every bank in a Scene or Song on one timeline, with the fader automation lanes for each bank underneath and the playhead following along as it plays. Edit notes, step sequence a pad, draw automation, and arrange the Song, then commit it to the EP-40.',
			},
			{
				title: 'Play the EP-40 from a keyboard',
				body: 'A velocity-sensitive keyboard with one-button major, minor, suspended, and diminished triads, 6th, 7th, and 9th extensions, custom chords on any button, up to three split zones, and an arpeggiator synced to the EP-40 clock.',
			},
			{
				title: 'Every EP-40 pad setting on one screen',
				body: 'Trim, attack and release, volume, pitch, pan, play mode, time-stretch, and MIDI channel together with the waveform, plus hardware control over the trim window.',
			},
			{
				title: 'A Library for everything you save',
				body: 'Snapshot a single EP-40 bank to recall later, back up the project you are working on, or back up the entire system — all named, dated, and one tap from being restored, alongside your bounces. Preview a backup before restoring it, extract a project from a system backup, and iCloud syncs the whole Library across your Apple devices.',
			},
			{
				title: 'A real sample editor',
				body: 'Crop, normalize, reverse, repitch, flatten stereo to mono, and change sample rate, then add three-band EQ, 1176-style compression, distortion and saturation, Small Stone phaser, Juno chorus, tremolo, delay, and reverb.',
			},
			{
				title: 'Stems',
				body: 'Split any sample into isolated drums, bass, vocals, guitar, and instruments, then remix or mute before sending it to an EP-40 pad.',
			},
		],
		faq: [
			{
				q: 'Does Best Friend work with the Teenage Engineering EP-40 Riddim?',
				a: 'Yes. The EP-40 Riddim is fully supported, including multi-sample building, the Supertone settings, the pad editor, whole-bank view, stem splitting, and backups. Best Friend also ships an EP-40 theme in both light and dark mode.',
			},
			{
				q: 'Can I build multi-samples on the EP-40?',
				a: 'Yes. Best Friend can build and edit multi-samples on the EP-40. Layer several samples together, set the length, crop and loop each layer, preview the result, then save it as a single waveform. Individual layers stay editable afterwards.',
			},
			{
				q: 'Can I edit the EP-40 Supertone settings in Best Friend?',
				a: 'You can see them. Each Supertone pad shows its two synth values beside Amp and Pitch, following the hardware knobs as you turn them, but they can only be changed on the EP-40 itself. The rest of the pad settings are fully editable.',
			},
			{
				q: 'What cable do I need to connect an EP-40 to an iPhone or Android phone?',
				a: cableAnswer('EP-40 Riddim'),
			},
			{ q: 'Can I back up my EP-40 Riddim?', a: backupAnswer('EP-40 Riddim') },
			{ q: 'Can I export audio stems from my EP-40 Riddim?', a: bounceAnswer('EP-40 Riddim') },
			{ q: 'What do I need to run Best Friend?', a: osAnswer('EP-40 Riddim') },
		],
	},
	{
		slug: 'ep-1320',
		name: 'EP-1320',
		sub: 'Medieval',
		full: 'EP-1320 Medieval',
		productUrl: 'https://teenage.engineering/products/ep-1320',
		description:
			'Best Friend is the unrivalled companion app for the Teenage Engineering EP-1320 Medieval. Edit your Scenes and every pad setting, bounce real stems, process samples, and back up your projects from iPhone, iPad, Mac, or Android.',
		intro:
			"The EP-1320 Medieval ships with a library worth rearranging. Best Friend lays it out in the hardware's own groups, edits your own samples properly before they land on a pad, and snapshots a bank you want back later.",
		highlights: [
			{
				title: 'The whole Medieval library, laid out',
				body: "Samples follow the EP-1320's own groups: Perx, Phrasi, Instrum, Solus, Sonum, and Aperto 1–5. Factory sounds carry a lock, so you always know what is built in. Play them, load them to a pad, or duplicate one to another slot and edit the copy.",
			},
			{
				title: 'Bounce real EP-1320 stems',
				body: 'Export multi-track audio stems of a Scene straight off the EP-1320. All 48 pads come out isolated from the real samples and pad data — not AI separation — with fader automation included. Individual stems, group mixdowns, a stereo mixdown, and the MIDI, all ready for your DAW. Or turn on Automatic Capture to record the mix, each group, and every pad in real time, effects included.',
			},
			{
				title: 'See and edit a whole EP-1320 Scene',
				body: 'Every sequenced note across every bank in a Scene on one timeline, with the fader automation lanes underneath and the playhead following as it plays. Edit notes, step sequence a pad, and draw automation, then commit it to the EP-1320.',
			},
			{
				title: 'Play the EP-1320 from a keyboard',
				body: 'A velocity-sensitive keyboard with one-button major, minor, suspended, and diminished triads, 6th, 7th, and 9th extensions, your own chords saved to any button, up to three split zones, and an arpeggiator synced to the EP-1320 clock.',
			},
			{
				title: 'Every EP-1320 pad setting on one screen',
				body: 'Trim, attack and release, volume, pitch, pan, play mode, time-stretch, and MIDI channel, with the waveform above them and hardware control over the trim window.',
			},
			{
				title: 'See a whole EP-1320 bank at once',
				body: 'Every pad in the group as a grid of waveforms and names. Move, copy, and chop pads, or change settings on several at once, without leaving the view.',
			},
			{
				title: 'A Library for everything you save',
				body: 'Snapshot a single EP-1320 bank to recall later, back up the current project, or back up the entire system. Everything is named, dated, and restorable in one tap, filed alongside your bounces. Preview a backup before restoring it, extract a project from a system backup, and iCloud keeps it all in sync across your Apple devices. Choose whether a backup includes the factory samples.',
			},
			{
				title: 'A real sample editor',
				body: 'Crop, normalize, reverse, repitch, flatten stereo to mono, and change sample rate, then stack three-band EQ, 1176-style compression, distortion and saturation, Small Stone phaser, Juno chorus, tremolo, delay, and reverb.',
			},
			{
				title: 'Stems',
				body: 'Split any sample into isolated drums, bass, vocals, guitar, and instruments, then remix the levels or mute a track entirely.',
			},
			{
				title: "What's different on the EP-1320",
				body: "The hardware sets a few limits. It plays its factory multi-samples but doesn't support user-created ones, and it has no Song mode. Playback stops when you edit pads or Scenes, so Performance mode isn't offered. Its pads also need a MIDI channel and note before Best Friend can see you press them, which you can set in bulk from the pad grid.",
			},
		],
		faq: [
			{
				q: 'Does Best Friend work with the Teenage Engineering EP-1320 Medieval?',
				a: 'Yes. Best Friend works with the EP-1320 Medieval, including Scene editing, the pad editor, whole-bank view, sample editing, stem splitting, bouncing, and backups, with an EP-1320 theme in both light and dark mode. User-created multi-samples, Song mode, and Performance mode are not available on the EP-1320.',
			},
			{
				q: 'Can I build multi-samples on the EP-1320?',
				a: "No. The EP-1320 plays its factory multi-samples, but Teenage Engineering has confirmed it doesn't support user-created ones, so Best Friend can't create, edit, or duplicate multi-samples on it. Building them is supported on the EP-40.",
			},
			{
				q: 'Why does my EP-1320 stop playing when I edit in Best Friend?',
				a: "The EP-1320's firmware stops playback whenever a pad, setting, or Scene is changed from Best Friend. The EP-133 and EP-40 don't do this. It only interrupts playback, and there is no risk to your EP-1320.",
			},
			{
				q: "Why doesn't Best Friend react when I press pads on my EP-1320?",
				a: "EP-1320 pads don't send MIDI notes by default. On the pad grid, select a group's pads, set a MIDI channel, and assign the Teenage Engineering note template, then repeat for each group. Tapping pads in the app works without any setup.",
			},
			{
				q: 'What cable do I need to connect an EP-1320 to an iPhone or Android phone?',
				a: cableAnswer('EP-1320 Medieval'),
			},
			{ q: 'Can I back up my EP-1320 Medieval?', a: backupAnswer('EP-1320 Medieval') },
			{
				q: 'Can I export audio stems from my EP-1320 Medieval?',
				a: bounceAnswer('EP-1320 Medieval', 'a Scene'),
			},
			{
				q: 'Can I add my own samples to the EP-1320?',
				a: 'Yes. Import samples from Files or pull audio straight out of a video, edit them in Best Friend, then send them to any pad. Your own samples can be edited and replaced in place. Factory samples are read-only on the hardware, but you can duplicate one to another slot and edit the copy.',
			},
			{ q: 'What do I need to run Best Friend?', a: osAnswer('EP-1320 Medieval') },
		],
	},
] as const;

export const deviceBySlug = (slug: string) => devices.find((device) => device.slug === slug);

// Site-wide FAQ. Deliberately phrased as the questions people type, not as feature headings.
export const faq: readonly FaqItem[] = [
	{
		q: 'What is Best Friend?',
		a: `Best Friend is a companion app for Teenage Engineering EP-Series samplers. It connects to an EP-133 K.O. II, EP-40 Riddim, or EP-1320 Medieval over USB-C and gives you a full-screen editor for pads and samples, stem splitting, multi-sample building, and backups. It is made by ${site.developer} and is not affiliated with Teenage Engineering.`,
	},
	{
		q: 'Which Teenage Engineering samplers does Best Friend support?',
		a: 'Best Friend supports the EP-133 K.O. II, the EP-40 Riddim, and the EP-1320 Medieval, and includes a matching theme for each in light and dark mode.',
	},
	{
		q: 'What cable do I need to connect my sampler to an iPhone, iPad, Mac, or Android phone?',
		a: 'Use a USB-C to USB-C data cable. Charge-only cables will not work. On a Lightning iPhone or iPad, use an MFi-certified Lightning to USB adapter together with a USB-IF certified USB-A to USB-C cable. On Android, your phone or tablet needs USB OTG support.',
	},
	{
		q: 'What does Best Friend cost?',
		a: `Best Friend is a one-time purchase of $${site.price} ${site.priceCurrency} per store. One App Store purchase covers iPhone, iPad, and Mac. One Google Play purchase covers your Android devices. Both support family sharing, and there is no subscription.`,
	},
	{
		q: 'Do I need to buy Best Friend separately for iPhone, iPad, and Mac?',
		a: 'No. One App Store purchase is universal across iPhone, iPad, and Mac, with the same editor and the same projects on each.',
	},
	{
		q: 'Do I need to buy Best Friend separately from Apple devices and Android devices?',
		a: 'Yes. The App Store and Google Play are separate storefronts, so a purchase on one does not carry across to the other. One App Store purchase covers all of your Apple devices, and one Google Play purchase covers all of your Android devices.',
	},
	{
		q: 'Does Best Friend work on Android?',
		a: `Yes. Best Friend is on Google Play and runs on Android ${site.minAndroid} or later, with the same features as the Apple version. Your phone or tablet needs USB OTG support and a USB-C data cable.`,
	},
	{
		q: 'What are the system requirements for Best Friend?',
		a: `Best Friend requires iOS ${site.minOs}, iPadOS ${site.minOs}, or macOS ${site.minOs} or later, or Android ${site.minAndroid} or later. On Mac it requires Apple silicon (M1 or later), and on Android it requires USB OTG support. You also need one of the supported EP-Series samplers and a USB-C data cable.`,
	},
	{
		q: 'Does Best Friend work without the hardware connected?',
		a: `Partly. Editing pads and Scenes, playing the keyboard, and sending samples need a wired connection to the hardware. The Library works without it: browse, preview, share, and bounce from your backups, and build kits and Bank Snapshots to load later.`,
	},
	{
		q: 'Can I back up my EP-133, EP-40, or EP-1320?',
		a: 'Yes. Best Friend makes Project and System backups, and can take Bank Snapshots of a single bank. All of them are named and dated, and any of them is one tap from being loaded back. Best Friend also supports importing Project and System from the official EP Sample Tool so you can keep your backups in one place.',
	},
	{
		q: 'Can I export individual stems from my EP?',
		a: 'Yes. Best Friend bounces multi-track audio stems of a Scene or an entire Song directly off the hardware. Every one of the 48 pads comes out as its own isolated track, with fader automation included. You can also export group mixdowns, a stereo mixdown, and the MIDI data from a Scene or Song, then bring everything into your DAW. To capture effects and Supertones, Automatic Capture plays the hardware and records the mix, each group, and every pad for you.',
	},
	{
		q: 'Does Best Friend use AI to separate stems?',
		a: 'Not for bouncing. When you export stems from a Scene or Song, Best Friend reads the real samples and pad data off your EP, so every pad is genuinely isolated rather than guessed at by a separation model. Stem splitting is a separate feature: that one does use source separation, but only to pull drums, bass, vocals, guitar, and instruments out of a single sample you bring in.',
	},
	{
		q: 'Can I see and edit my Scenes and Songs in Best Friend?',
		a: 'Yes. Best Friend shows every sequenced note across every bank in a Scene or Song on one timeline, along with the fader automation lanes for each bank, and the playhead follows automatically as it plays. You can also edit it: add, move, lengthen, and erase notes, step sequence a pad with accents and ratchets, draw fader automation, and reorder the Song. Edits are staged and written to the EP when you tap Commit. The EP-1320 has no Song mode, so it shows Scenes only.',
	},
	{
		q: 'Can I use an electronic drum kit with my EP?',
		a: 'Yes. Select pads on the pad grid and apply the Electric Drum Kit template to map them to the General MIDI drum notes, so kick, snare, and cymbals land where an e-kit sends them. You can also build and sync your own MIDI note templates.',
	},
	{
		q: 'Can I use Best Friend as a MIDI controller?',
		a: 'Yes. Best Friend includes a velocity-sensitive keyboard that plays your EP. Build major, minor, suspended, or diminished triads with a button and add a 6th, 7th, 9th, or the lower octave, save your own chords to any Chord or Extension button, split the keys into up to three zones for alternate positions, and run an arpeggiator with 5 modes, 6 rates, and 3 octaves synced to the hardware clock.',
	},
	{
		q: 'Does Best Friend sync across my devices?',
		a: 'On Apple devices, yes. iCloud automatically backs up and syncs your Bank Snapshots, project and system backups, bounces, MIDI patterns, and MIDI note templates across your iPhone, iPad, and Mac, so anything you save on one is there on the others.',
	},
	{
		q: 'Can Best Friend split a song into stems?',
		a: 'Yes. Any sample can be split into isolated drums, bass, vocals, guitar, and instruments. You can remix the levels or mute a track entirely, then send the result to a sample slot.',
	},
	{
		q: 'Can I build multi-samples?',
		a: "Yes, on the EP-40. Combine samples into one playable instrument, set the length, crop and loop each layer, preview it, then save it as a single waveform. You can also convert any sample, recording, or video into a multi-sample, auto-split into notes. The EP-133 and EP-1320 don't support user-created multi-samples.",
	},
	{
		q: 'Can I import samples from a video?',
		a: 'Yes. Best Friend can pull audio straight out of a video, bulk import from Files, record from a microphone or your EP, and on iOS 27 and macOS 27 record whatever another app is playing. Imported samples can be edited, renamed, reordered, and assigned to pads by drag and drop.',
	},
	{
		q: 'Does Best Friend collect any data?',
		a: 'No. Best Friend does not collect, store, or transmit personal data — everything stays on your device. This website is static, with no analytics, cookies, or tracking.',
	},
];
