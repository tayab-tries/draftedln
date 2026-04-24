import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getOrCreateUsageUser, incrementGenerationCount } from "@/lib/usage";

type GenerateRequest = {
  input?: string;
  tone?: "Professional" | "Casual" | "Punchy";
};

const FREE_GENERATION_LIMIT = 3;
const UPGRADE_MESSAGE = "You've used your 3 free generations. Upgrade to Pro for unlimited posts.";

export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ message: "Sign in to generate your first post." }, { status: 401 });
    }

    const user = getOrCreateUsageUser(userId);

    if (user.generationCount >= FREE_GENERATION_LIMIT) {
      return NextResponse.json(
        {
          message: UPGRADE_MESSAGE,
          generationCount: user.generationCount,
          generationsRemaining: 0,
          upgradeRequired: true,
        },
        { status: 403 }
      );
    }

    const { input, tone }: GenerateRequest = await request.json();

    if (!input?.trim()) {
      return NextResponse.json({ message: "Input is required." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ message: "Missing OPENAI_API_KEY." }, { status: 500 });
    }

    const selectedTone = tone || "Professional";

    const systemPrompt = `You are a LinkedIn ghostwriter for busy founders and consultants. Turn the user's rough thought into a compelling LinkedIn post.
Tone: ${selectedTone}
Rules:
- No cringe openers like "I'm humbled to share"
- No more than 3 hashtags
- Short paragraphs, lots of white space
- Sound like a real human, not corporate
- End with a question or hook that invites comments
- 150-220 words max`;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5-mini",
        input: [
          { role: "system", content: systemPrompt },
          { role: "user", content: input.trim() },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ message: errorText || "OpenAI request failed." }, { status: response.status });
    }

    const data = await response.json();
    const generatedText = data.output_text?.trim();

    if (!generatedText) {
      return NextResponse.json({ message: "No post was generated." }, { status: 500 });
    }

    const updatedUser = incrementGenerationCount(userId);

    return NextResponse.json({
      post: generatedText,
      generationCount: updatedUser.generationCount,
      generationsRemaining: Math.max(FREE_GENERATION_LIMIT - updatedUser.generationCount, 0),
    });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unexpected error." },
      { status: 500 }
    );
  }
}
