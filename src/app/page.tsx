"use client";
import { useState } from "react";

function Page() {
  const [recipe, setRecipe] = useState("");
  const [fromDiet, setFromDiet] = useState("Standard");
  const [toDiet, setToDiet] = useState("Vegetarian");
  const accent = "neutral";
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!recipe.trim()) { setError("Please enter a recipe."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipe, fromDiet, toDiet }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  const dietOptions = ["Standard", "Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "Paleo", "Low-Carb", "Nut-Free", "Low-Sodium", "Low-Fat"];

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 text-${accent}-400`}>AI Dietary Converter</h1>
        <p className="text-gray-400 text-sm">Convert any recipe between dietary lifestyles with proper substitutions</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Recipe Conversion</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Recipe (ingredients + instructions) *</label>
            <textarea value={recipe} onChange={e => setRecipe(e.target.value)} placeholder="Paste your recipe here with ingredients list and basic instructions..." rows={5} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-neutral-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">From Diet</label>
            <select value={fromDiet} onChange={e => setFromDiet(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-neutral-500">
              {dietOptions.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">To Diet</label>
            <select value={toDiet} onChange={e => setToDiet(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-neutral-500">
              {dietOptions.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={`px-8 py-3 rounded-lg font-semibold text-white ${loading ? 'bg-neutral-700 cursor-not-allowed' : 'bg-neutral-600 hover:bg-neutral-500 transition-all'}`}>
          {loading ? "Converting..." : "Convert Recipe"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Converted Recipe</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
