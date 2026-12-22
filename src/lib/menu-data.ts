export const menuCategories = [
  "All dishes",
  "Thakali & Local",
  "Starters",
  "Indian & Tandoori",
  "Mo:Mo & Chowmein",
  "Drinks & Tea",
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
    name: "Veg. Khana",
    category: "Thakali & Local",
    place: "Rs. 300/-",
    description:
      "Special Aagan Thakali Parikar with steamed rice, dal, seasonal vegetables, greens, and traditional pickles.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Local Chicken Khana",
    category: "Thakali & Local",
    place: "Rs. 450/-",
    description:
      "Authentic Thakali khana set served with slow-cooked local chicken curry, dal, greens, and ghee.",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Mutton Khana",
    category: "Thakali & Local",
    place: "Rs. 450/-",
    description:
      "Rich, spiced mutton curry paired with our signature Thakali khana platter.",
    image:
      "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Local Chicken Poleko",
    category: "Thakali & Local",
    place: "Rs. 699 / 1399 (Half/Full)",
    description:
      "Char-grilled local chicken marinated in Himalayan herbs and spices.",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Special Mutton Hyakula",
    category: "Thakali & Local",
    place: "Rs. 900/-",
    description:
      "Traditional Nepalese spiced mutton rib/neck specialty, slow-cooked to perfection.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Special Newari Khaja",
    category: "Thakali & Local",
    place: "Rs. 900/- (Veg Rs. 500/-)",
    description:
      "Festive Newari platter with beaten rice (chiura), spiced meats, black soybeans, and achar.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Paneer Chilly / Veg. Crispy",
    category: "Starters",
    place: "Rs. 390 / 300",
    description:
      "Crispy paneer cubes or mixed vegetables tossed in house-made spicy garlic-chilly sauce.",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Bhatmash & Peanut Sadheko",
    category: "Starters",
    place: "Rs. 199 / 225",
    description:
      "Crunchy roasted soybeans or peanuts tossed with fresh onions, green chilies, mustard oil, and lemon.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Chicken Chilly / Lollipop",
    category: "Starters",
    place: "Rs. 400 / 350",
    description:
      "Popular non-veg starters—juicy chicken chilly or crispy spiced chicken lollipops.",
    image:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Mutton Tass / Chhoila",
    category: "Starters",
    place: "Rs. 485 / 480",
    description:
      "Savory pan-seared mutton tass or smoky spiced chhoila, a local favorite.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Butter Chicken / Paneer Butter Masala",
    category: "Indian & Tandoori",
    place: "Rs. 440 / 425",
    description:
      "Creamy, rich tomato-butter gravy served with tender chicken or soft paneer cubes.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Special Tandury Chicken",
    category: "Indian & Tandoori",
    place: "Rs. 699 / 1350 (Half/Full)",
    description:
      "Smoky clay-oven roasted chicken marinated in yogurt and aromatic tandoori spices.",
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Mutton / Chicken Biryani",
    category: "Indian & Tandoori",
    place: "Rs. 455 / 399",
    description:
      "Fragrant basmati rice layered with spiced meat, caramelized onions, and herbs.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Steam / Jhol / C Mo:Mo",
    category: "Mo:Mo & Chowmein",
    place: "Rs. 199 – 325",
    description:
      "Handcrafted Veg or Non-Veg dumplings served steamed, fried, in tangy jhol, or chilly sauce.",
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Chowmein & Thukpa",
    category: "Mo:Mo & Chowmein",
    place: "Rs. 199 – 320",
    description:
      "Wok-tossed Veg, Chicken, Paneer, or Mix Chowmein and warming Himalayan Thukpa.",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Tea, Coffee & Sweet Lassi",
    category: "Drinks & Tea",
    place: "Rs. 50 – 150",
    description:
      "Black Tea, Lemon Tea, Hot Lemon with Honey, Milk Coffee, Sweet Lassi, and cold drinks.",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85",
  },
];
