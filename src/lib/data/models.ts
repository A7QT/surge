/**
 * One row in a model's "Platform" section on its product page — a labelled
 * highlight of a component (frame, drive, battery, etc.) with a short
 * sub-label and a paragraph of supporting copy.
 */
export interface PlatformRow {
	/** Component name, e.g. "Frame", "Drive", "Battery". */
	title: string;
	/** Short mono-styled tag shown under the title, e.g. "1200W hub · 52V". */
	sub: string;
	/** Descriptive paragraph rendered under the title/sub pair. */
	body: string;
}

/** One row in a model's spec sheet table (the "Spec sheet. No padding." section). */
export interface SheetRow {
	/** Spec label, e.g. "System voltage". */
	name: string;
	/** Spec value, e.g. "52V · 14S". */
	val: string;
	/** When true, the value is styled with the "volt" accent (used for the Limitless mode row). */
	volt?: boolean;
}

/** Full data record for a single Surge scooter, used to drive both the homepage lineup and the per-model product page. */
export interface Model {
	/** URL slug — also the route path, e.g. `breeze` maps to `/breeze`. */
	slug: string;
	/** Display name, e.g. "Breeze". */
	name: string;
	/** Longer intro sentence shown in the product page hero. */
	lede: string;
	/** Heading shown above the "Platform" section on the product page. */
	platformHead: string;
	/** Nominal system voltage, used for the big number on homepage lineup cards and product hero. */
	voltage: number;
	/** Human-readable motor configuration, e.g. "Single motor" or "Dual motor". */
	motors: string;
	/** Short mono-styled summary line shown on the homepage lineup card, e.g. "52V · 1200W · 20Ah". */
	statline: string;
	/** One-line marketing blurb shown on the homepage lineup card. */
	cardLine: string;
	/** Peak (not nominal) wattage, shown as a headline stat on the product page. */
	peakWatts: number;
	/** Rows for the product page's "Platform" section. */
	platform: PlatformRow[];
	/** Rows for the product page's spec sheet table. */
	sheet: SheetRow[];
}

/** The three Surge scooters, in display order (also the order used for homepage lineup and "next machine" cycling). */
export const models: Model[] = [
	{
		slug: 'breeze',
		name: 'Breeze',
		lede: 'The daily, taken seriously. 52 volts, full lighting, and hydraulic brakes on a frame we drew ourselves.',
		platformHead: 'Nothing on this machine is filler.',
		voltage: 52,
		motors: 'Single motor',
		statline: '52V · 1200W · 20Ah',
		cardLine: 'The daily. Light, simple, built to stay.',
		peakWatts: 2000,
		platform: [
			{
				title: 'Frame',
				sub: 'Drawn in-house',
				body: 'Our geometry, our deck, our folding mechanism. Serviced with standard tools and designed to outlast its first battery — then the one after that.'
			},
			{
				title: 'Drive',
				sub: '1200W hub · 52V',
				body: 'One motor, sized for the city. 1,200 watts nominal, 2,000 at peak, with the SurgeKurrent metering every amp it draws.'
			},
			{
				title: 'Battery',
				sub: '52V · 14S · 20Ah',
				body: 'A 1,040-watt-hour pack kept well inside its comfort zone, because the cheapest way to make a spec sheet look good is to lie about a battery.'
			},
			{
				title: 'Brakes',
				sub: 'Zoom hydraulic · 160mm',
				body: 'Real hydraulics, front and rear. Most commuters ship with a drum and a dream; this one stops on the first pull.'
			},
			{
				title: 'Lighting',
				sub: 'Head · tail · brake · deck',
				body: 'A full lighting system as standard equipment, not an accessory page. You ride at night; we planned for that.'
			}
		],
		sheet: [
			{ name: 'System voltage', val: '52V · 14S' },
			{ name: 'Motor', val: 'Single hub' },
			{ name: 'Power, nominal', val: '1200W' },
			{ name: 'Power, peak', val: '2000W' },
			{ name: 'Battery', val: '20Ah · 1040Wh' },
			{ name: 'Controller', val: 'SurgeKurrent' },
			{ name: 'Brakes', val: 'Zoom hydraulic · 160mm' },
			{ name: 'Lighting', val: 'Full system' },
			{ name: 'Firmware', val: 'Open · rider-flashable' },
			{ name: 'Limitless mode', val: 'Supported', volt: true }
		]
	},
	{
		slug: 'horizon',
		name: 'Horizon',
		lede: 'Everything the Breeze does, doubled. Two motors, 60 volts, Speedforks, and the pack to leave town on.',
		platformHead: 'Twice the copper. Same rules.',
		voltage: 60,
		motors: 'Dual motor',
		statline: '60V · 2400W · 25Ah',
		cardLine: 'Two motors and the range to leave the city.',
		peakWatts: 3000,
		platform: [
			{
				title: 'Dual drive',
				sub: '1200W ×2 · 60V',
				body: "The same hub motor as the Breeze, run in pairs. Two 1,200-watt units coordinated by one SurgeKurrent — all-wheel pull when the road points up, single-motor economy when it doesn't."
			},
			{
				title: 'Battery',
				sub: '60V · 25Ah',
				body: 'A 1,500-watt-hour pack — the difference between a scooter you commute on and a machine you plan a day around.'
			},
			{
				title: 'Suspension',
				sub: 'Speedforks',
				body: 'Speedfork suspension up front. At dual-motor speeds, suspension stops being comfort equipment and starts being how the wheel stays on the road.'
			},
			{
				title: 'Brakes',
				sub: 'Shimano hydraulic · 160mm',
				body: 'Proven mountain-bike hardware on 160mm rotors, because three thousand peak watts is only fun if the other half of the equation works.'
			},
			{
				title: 'Wheels',
				sub: '11-inch · street',
				body: 'Eleven-inch wheels on street rubber — the contact patch that turns power into motion instead of noise.'
			}
		],
		sheet: [
			{ name: 'System voltage', val: '60V' },
			{ name: 'Motors', val: 'Dual hub · 1200W ×2' },
			{ name: 'Power, nominal', val: '2400W' },
			{ name: 'Power, peak', val: '3000W' },
			{ name: 'Battery', val: '25Ah · 1500Wh' },
			{ name: 'Controller', val: 'SurgeKurrent' },
			{ name: 'Front suspension', val: 'Speedforks' },
			{ name: 'Brakes', val: 'Shimano hydraulic · 160mm' },
			{ name: 'Wheels', val: '11-inch · street tires' },
			{ name: 'Firmware', val: 'Open · rider-flashable' },
			{ name: 'Limitless mode', val: 'Supported', volt: true }
		]
	},
	{
		slug: 'x',
		name: 'Surge X',
		lede: '72 volts. 2,000-watt motors. The machine we built to find out where the ceiling actually is.',
		platformHead: 'Built at the ceiling.',
		voltage: 72,
		motors: 'Dual motor',
		statline: '72V · 4000W · 25Ah',
		cardLine: 'Four thousand watts. No compromises left.',
		peakWatts: 4000,
		platform: [
			{
				title: 'Dual drive',
				sub: '2000W ×2 · 72V',
				body: 'Four thousand watts across two hubs, sequenced by a SurgeKurrent scaled for the job. Traction is a firmware feature here, and you can read the firmware.'
			},
			{
				title: 'Battery',
				sub: '72V · 25Ah',
				body: 'An 1,800-watt-hour pack at 72 volts — the same energy moves on less current, so less of it leaves as heat and more of it feeds the motors.'
			},
			{
				title: 'Suspension',
				sub: 'Speedforks',
				body: 'Speedforks up front, tuned for what four kilowatts does to pavement. The X earns its suspension the honest way.'
			},
			{
				title: 'Brakes',
				sub: 'Hydraulic · 160mm',
				body: 'Hydraulic discs front and rear on 160mm rotors. The first spec we finalized, before either motor was chosen. That ordering was deliberate.'
			},
			{
				title: 'Wheels',
				sub: '11-inch · street',
				body: 'Eleven-inch street tires, the footprint to put real power down without negotiating.'
			}
		],
		sheet: [
			{ name: 'System voltage', val: '72V' },
			{ name: 'Motors', val: 'Dual hub · 2000W ×2' },
			{ name: 'Combined power', val: '4000W' },
			{ name: 'Battery', val: '25Ah · 1800Wh' },
			{ name: 'Controller', val: 'SurgeKurrent' },
			{ name: 'Front suspension', val: 'Speedforks' },
			{ name: 'Brakes', val: 'Hydraulic · 160mm' },
			{ name: 'Wheels', val: '11-inch · street tires' },
			{ name: 'Firmware', val: 'Open · rider-flashable' },
			{ name: 'Limitless mode', val: 'Supported', volt: true }
		]
	}
];

/** Looks up a model by its slug (e.g. "breeze"). Returns undefined if no model matches. */
export function getModel(slug: string): Model | undefined {
	return models.find((m) => m.slug === slug);
}
