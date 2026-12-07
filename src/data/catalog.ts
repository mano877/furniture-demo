export type Category = 'seating' | 'tables' | 'storage' | 'beds' | 'lighting';
export type Room = 'living' | 'dining' | 'bedroom' | 'work';

/** Finishes and covers, with the swatch colour used on product pages. */
export const finishes = {
  oak: { name: 'Natural oak', hex: '#c9a273' },
  smokedOak: { name: 'Smoked oak', hex: '#6f5138' },
  walnut: { name: 'Walnut', hex: '#7a5136' },
  reclaimed: { name: 'Reclaimed timber', hex: '#93673c' },
  blackAsh: { name: 'Black ash', hex: '#2c2a28' },
  greyWool: { name: 'Slate wool', hex: '#6f7072' },
  stoneLinen: { name: 'Stone linen', hex: '#c9c0b1' },
  ivoryBoucle: { name: 'Ivory bouclé', hex: '#ece6da' },
  tanLeather: { name: 'Saddle leather', hex: '#b57a45' },
  umberLeather: { name: 'Umber leather', hex: '#7b4a2f' },
  forestVelvet: { name: 'Forest velvet', hex: '#1f4b41' },
  ochreWool: { name: 'Ochre wool', hex: '#dba62a' },
  mistWool: { name: 'Mist wool', hex: '#9db4cc' },
  brass: { name: 'Brushed brass', hex: '#b88d4c' },
  graphite: { name: 'Graphite steel', hex: '#45484a' },
  rattan: { name: 'Natural rattan', hex: '#cfa66b' },
} as const;

export type Finish = keyof typeof finishes;

export interface Product {
  slug: string;
  name: string;
  kind: string;
  category: Category;
  rooms: Room[];
  price: number;
  /** Inches: width, depth, height. */
  size: { w: number; d: number; h: number };
  description: string;
  construction: string;
  /** The first finish is the one photographed. */
  finishes: Finish[];
  /** Weeks to make. */
  lead: number;
  alt: string;
  isNew?: boolean;
}

export const categories: { slug: Category; label: string }[] = [
  { slug: 'seating', label: 'Seating' },
  { slug: 'tables', label: 'Tables and desks' },
  { slug: 'storage', label: 'Storage' },
  { slug: 'beds', label: 'Beds' },
  { slug: 'lighting', label: 'Lighting' },
];

export const rooms: { slug: Room; label: string; line: string; image: string; focus?: string }[] = [
  { slug: 'living', label: 'Living', line: 'Low, deep and made for staying put', image: 'room-loft', focus: '50% 75%' },
  { slug: 'dining', label: 'Dining', line: 'Tables that survive homework and Sunday lunch', image: 'loft-table', focus: '50% 85%' },
  { slug: 'bedroom', label: 'Bedroom', line: 'Quiet shapes for the end of the day', image: 'room-bedroom', focus: '50% 60%' },
  { slug: 'work', label: 'Work', line: 'A desk you would choose to sit at', image: 'trestle-desk', focus: '50% 75%' },
];

/** Every product's photograph is public/images/<slug>.webp. */
export const products: Product[] = [
  {
    slug: 'tarn-sofa',
    name: 'Tarn',
    kind: 'Three-seat sofa',
    category: 'seating',
    rooms: ['living'],
    price: 3480,
    size: { w: 96, d: 40, h: 28 },
    description: 'A low, square sofa with arms wide enough for a plate. The seat is deep, so you can sit in it properly or not sit up at all.',
    construction: 'Kiln-dried beech frame, serpentine springs, feather-wrapped foam. All covers come off for cleaning.',
    finishes: ['greyWool', 'stoneLinen', 'ivoryBoucle'],
    lead: 8,
    alt: 'Low grey three-seat sofa behind a solid timber coffee table',
    isNew: true,
  },
  {
    slug: 'baulk-table',
    name: 'Baulk',
    kind: 'Coffee table',
    category: 'tables',
    rooms: ['living'],
    price: 1650,
    size: { w: 56, d: 26, h: 15 },
    description: 'Boards salvaged from barns and mills, wrapped into one solid block. Saw marks, nail holes and all.',
    construction: 'Reclaimed boards mitred over a birch core, set on a recessed plinth. Hardwax oil finish.',
    finishes: ['reclaimed', 'smokedOak'],
    lead: 6,
    alt: 'Block coffee table in reclaimed timber with two leather cubes',
    isNew: true,
  },
  {
    slug: 'kestrel-chair',
    name: 'Kestrel',
    kind: 'Lounge chair',
    category: 'seating',
    rooms: ['living'],
    price: 1480,
    size: { w: 28, d: 31, h: 30 },
    description: 'A thin steel line around a very comfortable seat. The leather starts out smart and ends up beautiful.',
    construction: 'Hand-welded steel frame, waxed full-grain leather over moulded foam.',
    finishes: ['umberLeather', 'tanLeather', 'greyWool'],
    lead: 7,
    alt: 'Pair of brown leather lounge chairs with slim black steel frames',
    isNew: true,
  },
  {
    slug: 'quarter-chair',
    name: 'Quarter',
    kind: 'Armchair',
    category: 'seating',
    rooms: ['living', 'bedroom'],
    price: 1320,
    size: { w: 30, d: 33, h: 29 },
    description: 'Two loose cushions held in a square steel frame. Light enough to turn towards the window, or the conversation.',
    construction: 'Flat-bar steel frame, removable covers, fibre-topped foam cushions.',
    finishes: ['ivoryBoucle', 'stoneLinen', 'tanLeather'],
    lead: 6,
    alt: 'White cushioned armchair in an angular black steel frame',
    isNew: true,
  },
  {
    slug: 'orbit-table',
    name: 'Orbit',
    kind: 'Round coffee table',
    category: 'tables',
    rooms: ['living'],
    price: 1180,
    size: { w: 42, d: 42, h: 15 },
    description: 'A generous oak circle on a crossed base. No corners, which your shins and your toddler will appreciate.',
    construction: 'Solid oak edge, oak-veneered top, interlocking base. Ships flat and slots together without tools.',
    finishes: ['oak', 'smokedOak', 'blackAsh'],
    lead: 5,
    alt: 'Round oak coffee table on a crossed base in morning light',
    isNew: true,
  },
  {
    slug: 'cane-credenza',
    name: 'Lattice',
    kind: 'Credenza',
    category: 'storage',
    rooms: ['living', 'dining'],
    price: 2640,
    size: { w: 72, d: 18, h: 28 },
    description: 'Three open bays over three cane doors. Records, glasses, board games and the cables you would rather not see.',
    construction: 'Solid and veneered oak, hand-woven cane panels, steel sled base. Cable cut-outs behind each bay.',
    finishes: ['oak', 'walnut'],
    lead: 9,
    alt: 'Oak credenza with woven cane doors below a round mirror',
    isNew: true,
  },
  {
    slug: 'spool-stool',
    name: 'Spool',
    kind: 'Side table and stool',
    category: 'tables',
    rooms: ['living', 'bedroom'],
    price: 390,
    size: { w: 15, d: 15, h: 19 },
    description: 'Coopered like a barrel and turned like a cotton reel. Put a lamp on it, or sit on it when there are too many people.',
    construction: 'Coopered solid mango wood with a soft, matt finish.',
    finishes: ['oak', 'blackAsh'],
    lead: 3,
    alt: 'Hourglass-shaped pale wooden stool with a small plant on top',
  },
  {
    slug: 'saddle-sofa',
    name: 'Corran',
    kind: 'Leather sofa',
    category: 'seating',
    rooms: ['living'],
    price: 4250,
    size: { w: 88, d: 37, h: 33 },
    description: 'Thick saddle leather over a show-wood frame. Every scratch joins in. We have one in the workshop that is fifteen years old and better for it.',
    construction: 'Solid oak frame, webbed seat, aniline leather, feather-topped cushions.',
    finishes: ['tanLeather', 'umberLeather'],
    lead: 10,
    alt: 'Tan leather three-seat sofa with a low wooden frame',
  },
  {
    slug: 'velvet-sofa',
    name: 'Alder',
    kind: 'Velvet sofa',
    category: 'seating',
    rooms: ['living'],
    price: 2980,
    size: { w: 84, d: 36, h: 33 },
    description: 'One long bench cushion, two bolsters and a colour that does most of the decorating for you.',
    construction: 'Beech frame, pocket-sprung bench seat, stain-resistant cotton velvet, turned oak legs.',
    finishes: ['forestVelvet', 'greyWool', 'stoneLinen'],
    lead: 8,
    alt: 'Deep green velvet sofa against a pale wall',
  },
  {
    slug: 'dune-sofa',
    name: 'Dune',
    kind: 'Modular sofa',
    category: 'seating',
    rooms: ['living'],
    price: 3890,
    size: { w: 102, d: 41, h: 31 },
    description: 'Wide, slouchy modules that push together or pull apart. Start with two and add a corner when life expands.',
    construction: 'Steel-linked hardwood modules, layered foam and fibre, washable brushed covers.',
    finishes: ['tanLeather', 'stoneLinen', 'greyWool'],
    lead: 8,
    alt: 'Wide brown modular sofa beside dried pampas grass',
  },
  {
    slug: 'harbour-armchair',
    name: 'Harbour',
    kind: 'Armchair',
    category: 'seating',
    rooms: ['living', 'bedroom'],
    price: 1190,
    size: { w: 29, d: 31, h: 33 },
    description: 'A neat, upright armchair for corners that need a reason to exist. Firm enough to read in, soft enough to nap in.',
    construction: 'Beech frame, sprung seat, wool-blend cover, black ash legs.',
    finishes: ['ochreWool', 'greyWool', 'forestVelvet'],
    lead: 6,
    alt: 'Ochre yellow armchair beside a slim brass floor lamp',
  },
  {
    slug: 'reading-chair',
    name: 'Fjell',
    kind: 'Reading chair',
    category: 'seating',
    rooms: ['living', 'bedroom'],
    price: 1090,
    size: { w: 30, d: 32, h: 34 },
    description: 'Curved around the shoulders, buttoned at the back and angled for a long chapter. Add a lamp and ignore the phone.',
    construction: 'Moulded plywood shell, high-resilience foam, wool cover, solid oak legs.',
    finishes: ['mistWool', 'stoneLinen', 'ochreWool'],
    lead: 6,
    alt: 'Pale blue buttoned reading chair with a small table and lamp',
  },
  {
    slug: 'pivot-chair',
    name: 'Pivot',
    kind: 'Swivel chair',
    category: 'seating',
    rooms: ['work', 'living'],
    price: 940,
    size: { w: 26, d: 28, h: 31 },
    description: 'An armless lounge chair that turns on a four-star oak base. Good at a desk, better beside a window.',
    construction: 'Cold-cured foam over a steel core, textured weave, solid oak base with a self-returning swivel.',
    finishes: ['stoneLinen', 'greyWool', 'tanLeather'],
    lead: 5,
    alt: 'Armless oatmeal swivel chair on a four-legged oak base',
  },
  {
    slug: 'dining-chair',
    name: 'Brook',
    kind: 'Dining chair',
    category: 'seating',
    rooms: ['dining', 'work'],
    price: 420,
    size: { w: 20, d: 23, h: 36 },
    description: 'A high, waisted back and a properly padded seat. Designed for the two hours after the plates are cleared.',
    construction: 'Solid oak legs, steam-bent back, wool-blend cover.',
    finishes: ['greyWool', 'stoneLinen', 'forestVelvet'],
    lead: 5,
    alt: 'Grey upholstered dining chair with pale oak legs',
  },
  {
    slug: 'kitchen-stool',
    name: 'Heron',
    kind: 'Counter stool',
    category: 'seating',
    rooms: ['dining'],
    price: 310,
    size: { w: 18, d: 15, h: 25 },
    description: 'A scooped seat carved from a single piece of walnut. It tucks right under the counter and out of the way.',
    construction: 'Solid walnut, wedged through-tenons, hardwax oil.',
    finishes: ['walnut', 'oak'],
    lead: 4,
    alt: 'Dark carved walnut stools at a white kitchen counter',
  },
  {
    slug: 'refectory-table',
    name: 'Refectory',
    kind: 'Dining table',
    category: 'tables',
    rooms: ['dining'],
    price: 3200,
    size: { w: 84, d: 40, h: 30 },
    description: 'A long plank top on broad timber frames, with room for eight and no leg in anyone’s way. Built for noise.',
    construction: 'Full-stave walnut top, bridle-jointed frames. The base unbolts for narrow stairs.',
    finishes: ['walnut', 'oak', 'smokedOak'],
    lead: 10,
    alt: 'Long walnut dining table with six grey chairs against a dark wall',
  },
  {
    slug: 'loft-table',
    name: 'Long Acre',
    kind: 'Dining table',
    category: 'tables',
    rooms: ['dining', 'work'],
    price: 2450,
    size: { w: 72, d: 34, h: 30 },
    description: 'Round legs, soft corners and a top thin enough to look light. Seats six and squeezes eight.',
    construction: 'Solid oak throughout, dowelled and glued. No screws and no veneer.',
    finishes: ['oak', 'walnut', 'blackAsh'],
    lead: 8,
    alt: 'Oak dining table and chairs in a bright, bare loft',
  },
  {
    slug: 'round-table',
    name: 'Commons',
    kind: 'Round table',
    category: 'tables',
    rooms: ['dining'],
    price: 2100,
    size: { w: 63, d: 63, h: 29 },
    description: 'A round table keeps everyone in the same conversation. The slim steel column leaves room for all the knees.',
    construction: 'Oak-veneered top with a solid lipping, steel column and base plate.',
    finishes: ['oak', 'smokedOak'],
    lead: 7,
    alt: 'Round oak table with four grey chairs on a polished concrete floor',
  },
  {
    slug: 'trestle-desk',
    name: 'Draughtsman',
    kind: 'Trestle desk',
    category: 'tables',
    rooms: ['work'],
    price: 1380,
    size: { w: 64, d: 28, h: 29 },
    description: 'A clear, calm surface on two folding trestles. Moves house in the back of a small car.',
    construction: 'Solid walnut top with breadboard ends, folding trestles, leather-lined rests.',
    finishes: ['walnut', 'oak'],
    lead: 6,
    alt: 'Walnut trestle desk and chair in patterned sunlight',
  },
  {
    slug: 'console-desk',
    name: 'Ledger',
    kind: 'Console desk',
    category: 'tables',
    rooms: ['work', 'bedroom'],
    price: 1250,
    size: { w: 60, d: 22, h: 30 },
    description: 'Slim enough for a hallway, deep enough for a laptop. Three drawers for everything that usually lives on top.',
    construction: 'Solid oak case, dovetailed drawers, powder-coated steel legs.',
    finishes: ['oak', 'walnut'],
    lead: 6,
    alt: 'Slim oak desk with drawers and a potted plant on top',
  },
  {
    slug: 'plank-coffee-table',
    name: 'Plank',
    kind: 'Coffee table',
    category: 'tables',
    rooms: ['living'],
    price: 740,
    size: { w: 46, d: 20, h: 16 },
    description: 'Three thick boards and four steel pins. There is very little to it, which is why the timber has to be good.',
    construction: 'Reclaimed boards, tongued together, on solid steel hairpin legs.',
    finishes: ['reclaimed', 'oak'],
    lead: 3,
    alt: 'Plank-topped coffee table on black hairpin legs by a grey sofa',
  },
  {
    slug: 'side-table',
    name: 'Notch',
    kind: 'Side table',
    category: 'tables',
    rooms: ['living', 'bedroom'],
    price: 560,
    size: { w: 22, d: 15, h: 23 },
    description: 'A C-shaped table with a slot for the books you are halfway through. Slides over the arm of a sofa.',
    construction: 'Solid and veneered walnut with splayed, turned legs.',
    finishes: ['walnut', 'oak'],
    lead: 4,
    alt: 'Sculptural C-shaped wooden side table holding books',
  },
  {
    slug: 'bedside',
    name: 'Burrow',
    kind: 'Bedside cabinet',
    category: 'storage',
    rooms: ['bedroom'],
    price: 620,
    size: { w: 20, d: 15, h: 24 },
    description: 'A rounded timber box with one shelf and no drawer to lose things in. Soft corners for half-asleep reaching.',
    construction: 'Solid reclaimed pine, finger-jointed, with a hand-rubbed wax finish.',
    finishes: ['reclaimed', 'oak'],
    lead: 4,
    alt: 'Rounded wooden bedside cabinet stacked with books',
  },
  {
    slug: 'wardrobe',
    name: 'Tallboy',
    kind: 'Wardrobe',
    category: 'storage',
    rooms: ['bedroom'],
    price: 2900,
    size: { w: 40, d: 23, h: 76 },
    description: 'Book-matched doors above two deep drawers. The grain runs unbroken from top to bottom, because someone took the time.',
    construction: 'Walnut veneer on birch ply, solid edges, oak drawer boxes, full-width hanging rail.',
    finishes: ['walnut', 'oak', 'blackAsh'],
    lead: 10,
    alt: 'Tall walnut wardrobe with two doors and two lower drawers',
  },
  {
    slug: 'library-wall',
    name: 'Stacks',
    kind: 'Library wall',
    category: 'storage',
    rooms: ['work', 'living'],
    price: 6800,
    size: { w: 144, d: 13, h: 98 },
    description: 'Staggered oak shelving made to the inch for your wall. The price here is for the one pictured. Yours starts with a tape measure.',
    construction: 'Oak-veneered birch ply, lipped in solid oak, scribed to your walls and fitted by us.',
    finishes: ['oak', 'walnut', 'blackAsh'],
    lead: 14,
    alt: 'Floor-to-ceiling staggered oak bookshelves beside a window',
  },
  {
    slug: 'platform-bed',
    name: 'Raft',
    kind: 'Platform bed',
    category: 'beds',
    rooms: ['bedroom'],
    price: 2780,
    size: { w: 84, d: 94, h: 14 },
    description: 'A broad timber platform that leaves a ledge all round for a book, a glass or a cat. Takes a queen mattress.',
    construction: 'Reclaimed beams, coach-bolted corners, sprung slats. Mattress not included.',
    finishes: ['reclaimed', 'smokedOak'],
    lead: 8,
    alt: 'Low platform bed in chunky timber with white linen',
  },
  {
    slug: 'upholstered-bed',
    name: 'Haven',
    kind: 'Upholstered bed',
    category: 'beds',
    rooms: ['bedroom'],
    price: 2350,
    size: { w: 68, d: 88, h: 48 },
    description: 'A tall, gently winged headboard at the right angle for reading. Takes a queen mattress.',
    construction: 'Hardwood frame, sprung slats, removable linen cover. Mattress not included.',
    finishes: ['stoneLinen', 'ivoryBoucle', 'greyWool'],
    lead: 7,
    alt: 'Cream upholstered bed in a soft white panelled bedroom',
  },
  {
    slug: 'brass-pendant',
    name: 'Bell',
    kind: 'Pendant light',
    category: 'lighting',
    rooms: ['dining', 'living'],
    price: 420,
    size: { w: 12, d: 12, h: 13 },
    description: 'Spun brass, brushed by hand and left to deepen over time. Lovely alone and better in a cluster.',
    construction: 'Spun brass shade, 10 foot fabric flex, dimmable. Priced per pendant.',
    finishes: ['brass', 'graphite'],
    lead: 3,
    alt: 'Cluster of brushed brass dome pendants at different heights',
  },
  {
    slug: 'task-lamp',
    name: 'Crane',
    kind: 'Floor lamp',
    category: 'lighting',
    rooms: ['work', 'living', 'bedroom'],
    price: 290,
    size: { w: 14, d: 18, h: 58 },
    description: 'A workshop lamp with better manners. The head tilts and turns, and stays exactly where you leave it.',
    construction: 'Powder-coated steel, cast base, foot switch.',
    finishes: ['graphite', 'brass'],
    lead: 2,
    alt: 'Graphite floor lamp with a domed, tilting head',
  },
  {
    slug: 'woven-pendant',
    name: 'Skep',
    kind: 'Woven pendant',
    category: 'lighting',
    rooms: ['living', 'dining', 'bedroom'],
    price: 340,
    size: { w: 18, d: 18, h: 21 },
    description: 'Named for the old straw beehives. It throws soft, patterned light over everything underneath.',
    construction: 'Hand-woven rattan on a steel ring, 10 foot fabric flex. Priced per pendant.',
    finishes: ['rattan', 'blackAsh'],
    lead: 4,
    alt: 'Two woven rattan pendants above a relaxed living room',
  },
];

export interface Scene {
  id: string;
  label: string;
  image: string;
  alt: string;
  /** Positions are percentages of the full photograph. */
  spots: { slug: string; x: number; y: number }[];
}

/** Rooms that can be explored on the homepage. */
export const scenes: Scene[] = [
  {
    id: 'pavilion',
    label: 'The pavilion',
    image: 'room-pavilion',
    alt: 'Wide living room with a grey sofa, timber coffee table and leather lounge chairs',
    spots: [
      { slug: 'tarn-sofa', x: 66, y: 70 },
      { slug: 'baulk-table', x: 58.5, y: 78 },
      { slug: 'kestrel-chair', x: 85, y: 78 },
    ],
  },
  {
    id: 'corner',
    label: 'The corner apartment',
    image: 'room-sunlit',
    alt: 'Sunlit apartment with white armchairs and a round oak coffee table',
    spots: [
      { slug: 'quarter-chair', x: 32.7, y: 58 },
      { slug: 'orbit-table', x: 57.5, y: 67 },
    ],
  },
  {
    id: 'garden',
    label: 'The garden room',
    image: 'credenza',
    alt: 'Green room with a cane credenza, round mirror and large plants',
    spots: [
      { slug: 'cane-credenza', x: 42, y: 64 },
      { slug: 'spool-stool', x: 91, y: 70 },
    ],
  },
];

export const findProduct = (slug?: string) => products.find((p) => p.slug === slug);
export const dimensions = ({ size: { w, d, h } }: Product) => `${w} × ${d} × ${h} in`;

export const priceBands = [
  { value: 'under-1000', label: 'Under $1,000', test: (p: number) => p < 1000 },
  { value: '1000-2500', label: '$1,000 to $2,500', test: (p: number) => p >= 1000 && p <= 2500 },
  { value: 'over-2500', label: 'Over $2,500', test: (p: number) => p > 2500 },
] as const;

export interface Filters {
  category?: string | null;
  room?: string | null;
  price?: string | null;
  sort?: string | null;
}

export function filterProducts({ category, room, price, sort }: Filters, list = products) {
  const band = priceBands.find((b) => b.value === price);
  const out = list.filter((p) => (!category || p.category === category) && (!room || p.rooms.includes(room as Room)) && (!band || band.test(p.price)));
  if (sort === 'price-asc') out.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') out.sort((a, b) => b.price - a.price);
  if (sort === 'lead') out.sort((a, b) => a.lead - b.lead);
  return out;
}

/** Pieces from other categories that share a room, so the suggestions make a set. */
export function pairsWith(product: Product, count = 3) {
  const shared = products.filter((p) => p !== product && p.rooms.some((r) => product.rooms.includes(r)));
  const chosen: Product[] = [];
  for (const p of shared) if (p.category !== product.category && !chosen.some((c) => c.category === p.category)) chosen.push(p);
  return [...chosen, ...shared.filter((p) => !chosen.includes(p))].slice(0, count);
}
