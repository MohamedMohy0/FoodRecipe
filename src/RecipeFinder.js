import React, { useState, useEffect } from "react";
import axios from "axios";

export default function RecipeFinder() {
const API_KEY = "0318ab69af92446183e04e8b651a4bd5"; // ضع مفتاحك هنا
const categories = {
  Vegetables: [
    "Tomato",
    "Onion",
    "Carrot",
    "Broccoli",
    "Spinach",
    "Garlic",
    "Potato",
    "Sweet Potato",
    "Cucumber",
    "Peas",
    "Corn",
    "Bell Pepper",
    "Zucchini",
    "Eggplant",
    "Mushroom",
    "Asparagus",
    "Cauliflower",
    "Cabbage",
    "Lettuce",
    "Celery",
    "Kale",
    "Leek",
    "Radish",
    "Beetroot",
    "Pumpkin",
    "Butternut Squash",
    "Green Beans",
    "Brussels Sprouts",
    "Okra",
  ],
  Fruits: [
    "Apple",
    "Banana",
    "Orange",
    "Lemon",
    "Lime",
    "Strawberry",
    "Blueberry",
    "Raspberry",
    "Pineapple",
    "Mango",
    "Peach",
    "Pear",
    "Plum",
    "Grapes",
    "Kiwi",
    "Watermelon",
    "Cantaloupe",
    "Avocado",
    "Coconut",
  ],
  Meats: [
    "Chicken",
    "Beef",
    "Turkey",
    "Lamb",
    "Duck",
    "Veal",
    "Goat",
    "Bacon",
    "Sausage",
    "Ground Beef",
    "Chicken Breast",
    "Chicken Thigh",
    "Ribs",
  ],
  Seafood: [
    "Fish",
    "Salmon",
    "Tuna",
    "Cod",
    "Haddock",
    "Shrimp",
    "Prawn",
    "Crab",
    "Lobster",
    "Mussels",
    "Clams",
    "Scallops",
    "Squid",
    "Octopus",
    "Anchovy",
  ],
  Dairy: [
    "Cheese",
    "Cheddar",
    "Mozzarella",
    "Feta",
    "Parmesan",
    "Cream Cheese",
    "Milk",
    "Whole Milk",
    "Skim Milk",
    "Yogurt",
    "Greek Yogurt",
    "Butter",
    "Cream",
    "Sour Cream",
    "Egg",
  ],
  Grains: [
    "Rice",
    "Brown Rice",
    "White Rice",
    "Pasta",
    "Spaghetti",
    "Macaroni",
    "Bread",
    "Whole Wheat Bread",
    "Oats",
    "Quinoa",
    "Couscous",
    "Barley",
    "Bulgar",
    "Tortilla",
    "Noodles",
  ],
  Legumes: [
    "Lentils",
    "Chickpeas",
    "Kidney Beans",
    "Black Beans",
    "Pinto Beans",
    "White Beans",
    "Green Beans",
    "Edamame",
    "Peanuts",
  ],
  NutsAndSeeds: [
    "Almonds",
    "Cashews",
    "Walnuts",
    "Pecans",
    "Hazelnuts",
    "Pistachios",
    "Chia Seeds",
    "Flax Seeds",
    "Sunflower Seeds",
    "Pumpkin Seeds",
    "Sesame Seeds",
  ],
  OilsAndFats: [
    "Olive Oil",
    "Vegetable Oil",
    "Canola Oil",
    "Coconut Oil",
    "Butter",
    "Ghee",
    "Lard",
  ],
  Spices: [
    "Salt",
    "Pepper",
    "Paprika",
    "Cumin",
    "Oregano",
    "Basil",
    "Thyme",
    "Rosemary",
    "Coriander",
    "Turmeric",
    "Chili Powder",
    "Cinnamon",
    "Nutmeg",
    "Ginger",
    "Garlic Powder",
    "Onion Powder",
    "Bay Leaf",
    "Cloves",
    "Curry Powder",
    "Cardamom",
  ],
  Condiments: [
    "Tomato Sauce",
    "Soy Sauce",
    "Honey",
    "Lemon Juice",
    "Lime Juice",
    "Vinegar",
    "Balsamic Vinegar",
    "Ketchup",
    "Mustard",
    "Mayonnaise",
    "Hot Sauce",
    "Barbecue Sauce",
    "Worcestershire Sauce",
    "Fish Sauce",
    "Tahini",
  ],
  Baking: [
    "Flour",
    "Sugar",
    "Brown Sugar",
    "Powdered Sugar",
    "Baking Powder",
    "Baking Soda",
    "Yeast",
    "Cornstarch",
    "Cocoa Powder",
    "Vanilla Extract",
  ],
  Others: [
    "Stock",
    "Broth",
    "Gelatin",
    "Tofu",
    "Tempeh",
    "Plant-based Milk",
    "Chocolate",
    "Peanut Butter",
  ],
};

const [selected, setSelected] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  // For detail view
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // Toggle ingredient
  const toggleIngredient = (item) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  // Call Spoonacular API for recipes
  const handleSearch = async () => {
    if (selected.length === 0) return;
    setLoading(true);
    setRecipes([]);
    try {
      const ingredientsParam = selected.join(",").toLowerCase();
      const res = await axios.get(
        "https://api.spoonacular.com/recipes/findByIngredients",
        {
          params: {
            ingredients: ingredientsParam,
            number: 50,
            ranking: 2,
            ignorePantry: false,
            apiKey: API_KEY,
          },
        }
      );
      setRecipes(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setRecipes([]);
    }
    setLoading(false);
  };

  // Load recipe details from Spoonacular
  const loadRecipeDetails = async (id) => {
    setLoadingDetails(true);
    try {
      const res = await axios.get(
        `https://api.spoonacular.com/recipes/${id}/information`,
        {
          params: { apiKey: API_KEY },
        }
      );
      setRecipeDetails(res.data);
      setSelectedRecipe(id);
    } catch (err) {
      console.error(err);
      setRecipeDetails(null);
    }
    setLoadingDetails(false);
  };

  // Back to list
  const goBack = () => {
    setSelectedRecipe(null);
    setRecipeDetails(null);
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6 text-green-700">
        🥗 What’s in Your Kitchen?
      </h1>

      {/* Ingredient selection */}
      {!selectedRecipe && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {Object.entries(categories).map(([category, items]) => (
              <div
                key={category}
                className="bg-white rounded-2xl shadow p-4 border"
              >
                <h2 className="text-xl font-semibold mb-3 text-green-600">
                  {category}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {items.map((item) => (
                    <label
                      key={item}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selected.includes(item)}
                        onChange={() => toggleIngredient(item)}
                        className="h-4 w-4 text-green-600"
                      />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="text-center mb-6">
            <button
              onClick={handleSearch}
              disabled={loading || selected.length === 0}
              className={`px-6 py-3 rounded-full font-bold text-white ${
                loading || selected.length === 0
                  ? "bg-gray-400"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? "Searching..." : "Find Recipes"}
            </button>
          </div>

          {/* Selected summary */}
          {selected.length > 0 && (
            <p className="text-center mb-6 text-gray-600 text-sm">
              Selected: <span className="font-medium">{selected.join(", ")}</span>
            </p>
          )}

          {/* Recipes grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.length === 0 && !loading && (
              <p className="col-span-full text-center text-gray-500">
                {selected.length === 0
                  ? "Select ingredients to get started."
                  : "No recipes found."}
              </p>
            )}

            {recipes.map((r) => (
              <div
                key={r.id}
                onClick={() => loadRecipeDetails(r.id)}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 border flex flex-col cursor-pointer"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />
                <h3 className="text-lg font-semibold mb-2 text-green-700">
                  {r.title}
                </h3>

                {/* Counts */}
                {r.usedIngredientCount !== undefined && (
                  <p className="text-sm text-gray-500 mb-1">
                    Used: {r.usedIngredientCount}
                  </p>
                )}
                {r.missedIngredientCount !== undefined && (
                  <p className="text-sm text-gray-500 mb-2">
                    Missing: {r.missedIngredientCount}
                  </p>
                )}

                {/* Lists */}
                {r.usedIngredients && r.usedIngredients.length > 0 && (
                  <div className="text-xs text-gray-600 mb-1">
                    <span className="font-medium text-green-700">✓ Used:</span>{" "}
                    {r.usedIngredients.map((ing) => ing.name).join(", ")}
                  </div>
                )}

                {r.missedIngredients && r.missedIngredients.length > 0 && (
                  <div className="text-xs text-gray-600 mb-2">
                    <span className="font-medium text-red-600">✗ Missing:</span>{" "}
                    {r.missedIngredients.map((ing) => ing.name).join(", ")}
                  </div>
                )}

                <p className="mt-auto text-green-600 hover:underline text-sm font-medium text-center">
                  View Recipe →
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Recipe Details */}
      {selectedRecipe && recipeDetails && (
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-6">
          <button
            onClick={goBack}
            className="mb-4 text-green-600 hover:underline"
          >
            ← Back to recipes
          </button>
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            {recipeDetails.title}
          </h2>
          <img
            src={recipeDetails.image}
            alt={recipeDetails.title}
            className="w-full h-60 object-cover rounded-xl mb-4"
          />
          {loadingDetails ? (
            <p>Loading details…</p>
          ) : (
            <>
              {recipeDetails.summary && (
                <p
                  className="text-gray-700 mb-4"
                  dangerouslySetInnerHTML={{ __html: recipeDetails.summary }}
                />
              )}
              {recipeDetails.instructions && (
                <div>
                  <h3 className="text-xl font-semibold mb-2">Instructions</h3>
                  <p
                    className="text-gray-700 whitespace-pre-line"
                    dangerouslySetInnerHTML={{
                      __html: recipeDetails.instructions,
                    }}
                  />
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}