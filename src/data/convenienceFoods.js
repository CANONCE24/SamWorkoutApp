// Planning ranges, not live shelf prices or branded nutrition facts.
// Availability examples checked 2026-12-13:
// https://www.foodpanda.ph/shop/h6jh/7-eleven-channel-7
// https://www.foodpanda.ph/shop/r1w6/7-eleven-bankal-lapu-lapu-r1w6/category/9c5566d0-571e-439f-a979-a378f6d9572a
// Protein ranges describe typical generic portions; always prefer the label.
export const convenienceFoods = [
  {
    id: "eggs",
    name: "Hard-boiled eggs",
    serving: "2 eggs",
    price: [40, 60],
    protein: [12, 14],
    vegetarian: true,
    tip: "Look in the chilled ready-meal section. Buy two single eggs if there is no twin pack.",
    allergens: "Egg",
  },
  {
    id: "tuna",
    name: "Canned tuna",
    serving: "1 can, about 100g drained fish",
    price: [45, 85],
    protein: [20, 26],
    vegetarian: false,
    tip: "Look for an easy-open can. Check drained weight and servings per can; sauced and corned tuna can contain less protein.",
    allergens: "Fish; check added ingredients",
  },
  {
    id: "milk",
    name: "Plain milk",
    serving: "1 small carton, 250ml",
    price: [30, 50],
    protein: [7, 9],
    vegetarian: true,
    tip: "A small protein top-up alongside food. Check that the carton is milk; flavored milk drinks can have different nutrition.",
    allergens: "Milk",
  },
  {
    id: "peanuts",
    name: "Roasted peanuts",
    serving: "1 small pack, 50g",
    price: [20, 40],
    protein: [10, 13],
    vegetarian: true,
    tip: "A shelf-stable snack. Choose plain or lightly salted when available; coated peanuts have different nutrition.",
    allergens: "Peanuts; check seasoning ingredients",
  },
  {
    id: "chicken",
    name: "Crunch Time fried chicken",
    serving: "1 medium piece, without rice",
    price: [75, 110],
    protein: [18, 25],
    vegetarian: false,
    tip: "For a filling comfort-food option, check the hot-food counter. Protein varies by cut and size; rice and drinks cost extra.",
    allergens: "May contain wheat, egg, milk or soy; check in store",
  },
];
