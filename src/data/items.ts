export type Item = {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: string;
};

export const ITEMS: Item[] = [
  { id: "1", title: "Build Hospitals", description: "Modern surgical & maternal wards", price: 12_000_000, icon: "🏥" },
  { id: "2", title: "Rural Schools Scholarships", description: "Tuition + devices for 10k students", price: 1_500_000, icon: "🎒" },
  { id: "3", title: "Clean Water Program", description: "Boreholes + purification for villages", price: 5_000_000, icon: "💧" },
  { id: "4", title: "Regional Light Rail", description: "Commuter rail connecting 3 cities", price: 6_000_000, icon: "🚆" },
  { id: "5", title: "Small-Grid Solar", description: "Micro-grids + storage for towns", price: 2_000_000, icon: "🔆" },
  { id: "6", title: "Biotech Research Lab", description: "5-year grant for vaccine research", price: 12_000_000, icon: "🧪" },
  { id: "7", title: "Startup Seed Fund", description: "50M seed fund for 100 startups", price: 5_000_000, icon: "🚀" },
  { id: "8", title: "Private Eco-Yacht", description: "Luxury vessel with submersible", price: 2_000_000, icon: "🛥️" },
  { id: "9", title: "Private Island Resort", description: "Exclusive resort with staff & villas", price: 95_000_000, icon: "🏝️" },
  { id: "10", title: "Masterpiece Art for Museum", description: "Acquire and exhibit for public", price: 22_000_000, icon: "🖼️" },
];
