import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API_KEY = "0318ab69af92446183e04e8b651a4bd5"; // ضع مفتاحك هنا

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios
      .get(`https://api.spoonacular.com/recipes/${id}/information`, {
        params: { apiKey: API_KEY }
      })
      .then((res) => {
        setRecipe(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [id]);

  if (!recipe) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-green-700">{recipe.title}</h1>
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded-2xl mb-4"
      />
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: recipe.summary }}
      />
      <h2 className="text-2xl font-semibold mt-6 mb-2">Instructions</h2>
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{
          __html: recipe.instructions || "<p>No instructions.</p>"
        }}
      />
      {recipe.sourceUrl && (
        <a
          href={recipe.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-green-600 hover:underline"
        >
          View original recipe
        </a>
      )}
    </div>
  );
}
