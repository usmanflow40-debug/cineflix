// Sample data: invented movies. Add an authorized affiliate link to affiliateUrl later.
const list = [
  { id: 1, title: "Crimson Harbor", genre: "Thriller", year: 2026, rating: 8.4, trending: true, art: "from-red-900 to-slate-900" },
  { id: 2, title: "The Last Orbit", genre: "Sci-Fi", year: 2025, rating: 8.1, trending: true, art: "from-indigo-900 to-black" },
  { id: 3, title: "Paper Lanterns", genre: "Drama", year: 2024, rating: 7.9, trending: true, art: "from-amber-700 to-red-950" },
  { id: 4, title: "Iron Meridian", genre: "Action", year: 2026, rating: 7.6, trending: true, art: "from-zinc-600 to-red-950" },
  { id: 5, title: "Hollow Pines", genre: "Horror", year: 2025, rating: 7.2, trending: true, art: "from-emerald-900 to-black" },
  { id: 6, title: "Second Act", genre: "Comedy", year: 2023, rating: 7.8, art: "from-pink-800 to-purple-950" },
  { id: 7, title: "Glass Kingdom", genre: "Drama", year: 2022, rating: 8.6, art: "from-sky-800 to-slate-950" },
  { id: 8, title: "Night Courier", genre: "Action", year: 2024, rating: 7.4, art: "from-orange-800 to-black" },
  { id: 9, title: "Static Bloom", genre: "Sci-Fi", year: 2023, rating: 7.7, art: "from-fuchsia-900 to-black" },
  { id: 10, title: "Borrowed Luck", genre: "Comedy", year: 2025, rating: 7.1, art: "from-yellow-700 to-stone-900" },
];

const about = [
  "A dock inspector finds a ship reported lost twelve years ago, and someone wants it to stay lost.",
  "A lone engineer must decide whether to bring a failing station home.",
  "Three sisters reopen their late father's lantern shop for one last festival.",
  "A retired surveyor is pulled back to stop a heist along a desert rail line.",
  "A family's quiet cabin holiday ends when the trees seem to move closer.",
  "A forgotten sitcom star gets one more chance, on a very small stage.",
  "A young heir learns her family's fortune rests on a single secret.",
  "A bike courier has until sunrise to deliver a package she should not open.",
  "A botanist hears a radio signal coming from inside her plants.",
  "Two friends share one winning ticket and very different plans for it.",
];

export const movies = list.map((m, i) => ({ ...m, description: about[i], affiliateUrl: "" }));
export const genres = ["All", "Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Thriller"];
