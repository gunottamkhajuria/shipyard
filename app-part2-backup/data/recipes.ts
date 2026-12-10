export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Basil", "Olive oil"],
    steps: [
      "Preheat the oven to its highest setting.",
      "Stretch the dough into a round base.",
      "Spread the sauce and add torn mozzarella.",
      "Bake until the crust blisters, then top with basil and olive oil.",
    ],
  },
  {
    id: "paneer-tikka",
    title: "Paneer Tikka",
    emoji: "🧆",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: ["Paneer cubes", "Thick yogurt", "Tikka masala", "Ginger-garlic paste", "Capsicum", "Onion"],
    steps: [
      "Mix yogurt, masala and ginger-garlic paste into a marinade.",
      "Coat the paneer and vegetables and rest for 30 minutes.",
      "Thread onto skewers.",
      "Grill or bake until charred at the edges.",
    ],
  },
  {
    id: "cold-brew",
    title: "Cold Brew Coffee",
    emoji: "☕",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Drinks",
    ingredients: ["Coarse ground coffee", "Cold water", "Ice", "Milk (optional)"],
    steps: [
      "Combine coffee and cold water in a jar.",
      "Steep in the fridge for 12 hours.",
      "Strain through a fine filter.",
      "Serve over ice, with milk if you like.",
    ],
  },
  {
    id: "veg-fried-rice",
    title: "Veg Fried Rice",
    emoji: "🍚",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "Chinese",
    ingredients: ["Cooked rice", "Carrot", "Beans", "Spring onion", "Soy sauce", "Garlic"],
    steps: [
      "Heat oil in a wok on high heat.",
      "Fry garlic and chopped vegetables for 2 minutes.",
      "Add the rice and soy sauce.",
      "Toss well and finish with spring onion.",
    ],
  },
  {
    id: "chocolate-brownie",
    title: "Chocolate Brownie",
    emoji: "🍫",
    minutes: 45,
    difficulty: "Medium",
    cuisine: "Dessert",
    ingredients: ["Dark chocolate", "Butter", "Sugar", "Eggs", "Flour", "Cocoa powder"],
    steps: [
      "Melt the chocolate and butter together.",
      "Whisk in sugar and eggs.",
      "Fold in flour and cocoa until just combined.",
      "Bake at 180°C for about 25 minutes.",
    ],
  },
  {
    id: "tacos",
    title: "Veggie Tacos",
    emoji: "🌮",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: ["Tortillas", "Black beans", "Corn", "Avocado", "Salsa", "Lime"],
    steps: [
      "Warm the beans and corn with spices.",
      "Toast the tortillas on a dry pan.",
      "Fill with beans, corn and sliced avocado.",
      "Top with salsa and a squeeze of lime.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}