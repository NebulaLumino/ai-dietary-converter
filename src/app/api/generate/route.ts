"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { recipe, fromDiet, toDiet } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a culinary dietitian and recipe developer. Convert the given recipe from one dietary style to another. Provide: a complete ingredient list with converted quantities, notes on what each ingredient substitutes and why, adjusted cooking instructions if needed, nutritional comparison (before vs after), and tips for best results with the converted recipe." },
        { role: "user", content: `Original Diet: ${fromDiet}\nTarget Diet: ${toDiet}\n\nRecipe:\n${recipe}` },
      ],
      temperature: 0.7, max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
