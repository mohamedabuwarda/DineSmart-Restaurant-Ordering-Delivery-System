// Menu item images mapping
import pizzaImg from "@/assets/food-pizza.jpg";
import pepperoniPizzaImg from "@/assets/food-pepperoni-pizza.jpg";
import bbqPizzaImg from "@/assets/food-bbq-pizza.jpg";
import burgerImg from "@/assets/food-burger.jpg";
import doubleBurgerImg from "@/assets/food-double-burger.jpg";
import mushroomBurgerImg from "@/assets/food-mushroom-burger.jpg";
import pastaImg from "@/assets/food-pasta.jpg";
import bologneseImg from "@/assets/food-bolognese.jpg";
import arrabiataImg from "@/assets/food-arrabbiata.jpg";
import saladImg from "@/assets/food-salad.jpg";
import greekSaladImg from "@/assets/food-greek-salad.jpg";
import gardenSaladImg from "@/assets/food-garden-salad.jpg";
import salmonImg from "@/assets/food-salmon.jpg";
import shrimpImg from "@/assets/food-shrimp.jpg";
import fishChipsImg from "@/assets/food-fish-chips.jpg";
import chickenImg from "@/assets/food-chicken.jpg";
import mozzarellaSticksImg from "@/assets/food-mozzarella-sticks.jpg";
import springRollsImg from "@/assets/food-spring-rolls.jpg";
import steakImg from "@/assets/food-steak.jpg";
import grilledChickenImg from "@/assets/food-grilled-chicken.jpg";
import lambChopsImg from "@/assets/food-lamb-chops.jpg";
import dessertImg from "@/assets/food-dessert.jpg";
import tiramisuImg from "@/assets/food-tiramisu.jpg";
import cheesecakeImg from "@/assets/food-cheesecake.jpg";

export const menuImageMap: { [key: string]: string } = {
  "Margherita Pizza": pizzaImg,
  "Pepperoni Pizza": pepperoniPizzaImg,
  "BBQ Chicken Pizza": bbqPizzaImg,
  "Classic Burger": burgerImg,
  "Double Cheeseburger": doubleBurgerImg,
  "Mushroom Swiss Burger": mushroomBurgerImg,
  "Pasta Carbonara": pastaImg,
  "Pasta Bolognese": bologneseImg,
  "Penne Arrabbiata": arrabiataImg,
  "Caesar Salad": saladImg,
  "Greek Salad": greekSaladImg,
  "Garden Salad": gardenSaladImg,
  "Grilled Salmon": salmonImg,
  "Shrimp Scampi": shrimpImg,
  "Fish & Chips": fishChipsImg,
  "Chicken Wings": chickenImg,
  "Mozzarella Sticks": mozzarellaSticksImg,
  "Spring Rolls": springRollsImg,
  "Premium Steak": steakImg,
  "Grilled Chicken": grilledChickenImg,
  "Lamb Chops": lambChopsImg,
  "Chocolate Lava Cake": dessertImg,
  "Tiramisu": tiramisuImg,
  "Cheesecake": cheesecakeImg,
};

export function getMenuItemImage(itemName: string, fallbackUrl?: string): string {
  return menuImageMap[itemName] || fallbackUrl || "/placeholder.svg";
}
