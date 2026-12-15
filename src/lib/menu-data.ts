export const menuCategories = [
  "All dishes",
  "Thakali table",
  "Far-West hills",
  "Western Terai & Tharu",
  "Across Nepal",
] as const;

export type MenuCategory = (typeof menuCategories)[number];
export type DishCategory = Exclude<MenuCategory, "All dishes">;

export type RegionalDish = {
  name: string;
  category: DishCategory;
  place: string;
  description: string;
  note?: string;
  image: string;
};

export const regionalDishes: RegionalDish[] = [
  {
    name: "Thakali khana",
    category: "Thakali table",
    place: "Thakali tradition",
    description:
      "A balanced meal often built around rice, dal, seasonal vegetables, greens, and pickles; accompaniments vary.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dhido with gundruk",
    category: "Far-West hills",
    place: "Hills of western Nepal",
    description:
      "A hearty millet- or buckwheat-based dhido paired with tangy fermented leafy greens.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dhikri",
    category: "Western Terai & Tharu",
    place: "Western Tharu food tradition",
    description:
      "Steamed rice-flour dumplings, traditionally served with chutney, lentils, or curry.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Chichar (Anadi rice)",
    category: "Western Terai & Tharu",
    place: "Western plains",
    description:
      "Steamed sticky rice made from Anadi, a traditional rice variety grown in Nepal’s western plains.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Ghonghi",
    category: "Western Terai & Tharu",
    place: "Tharu food tradition",
    description:
      "Freshwater snails cooked with spices; recipes and serving styles differ between communities.",
    note: "Contains freshwater snails. Ask about ingredients and cross-contact.",
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Manda",
    category: "Western Terai & Tharu",
    place: "Regional dumpling",
    description:
      "A filled dumpling that may use meat or vegetable fillings, depending on local recipe.",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Batuk",
    category: "Across Nepal",
    place: "Festival and home cooking",
    description:
      "A crisp, fried lentil patty enjoyed in different Nepali communities and food traditions.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Sekuwa",
    category: "Across Nepal",
    place: "Grilled meat tradition",
    description:
      "Meat marinated with spices and grilled; the meat used and seasoning vary by kitchen.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Terai fish curry",
    category: "Western Terai & Tharu",
    place: "Terai plains",
    description:
      "A curry or fried preparation made with freshwater fish, often shaped by local catch and season.",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dal bhat tarkari",
    category: "Across Nepal",
    place: "Everyday Nepali table",
    description:
      "Rice, lentil soup, and seasonal vegetable curry—a familiar meal with many regional variations.",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=85",
  },
];
