import { NextResponse } from "next/server";
import { buildIdeaPrompt, parseIdeaJson, type IdeaRequest } from "@/lib/idea";
import { getProductBySlug } from "@/lib/products";
import type { Product } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as IdeaRequest;
    const selectedProducts = body.selectedSlugs.map(getProductBySlug).filter(isProduct);

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }
    if (!body.skills || !body.market || !body.timeToBuild || !body.distribution) {
      return NextResponse.json({ error: "Missing generator inputs." }, { status: 400 });
    }
    if (selectedProducts.length === 0) {
      return NextResponse.json({ error: "Select at least one inspiration product." }, { status: 400 });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        input: buildIdeaPrompt(body, selectedProducts)
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ error: `OpenAI request failed: ${errorText}` }, { status: 502 });
    }

    const payload = await response.json();
    const text = extractOutputText(payload);
    const idea = parseIdeaJson(text);
    return NextResponse.json({ idea });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not generate idea.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function isProduct(product: Product | undefined): product is Product {
  return Boolean(product);
}

function extractOutputText(payload: unknown): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "output_text" in payload &&
    typeof payload.output_text === "string"
  ) {
    return payload.output_text;
  }

  const output = (payload as { output?: Array<{ content?: Array<{ text?: string }> }> }).output;
  const text = output
    ?.flatMap((item) => item.content ?? [])
    .map((content) => content.text)
    .filter(Boolean)
    .join("\n");

  if (!text) {
    throw new Error("OpenAI response did not include text output.");
  }
  return text;
}
