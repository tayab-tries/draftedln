import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getOrCreateUsageUser } from "@/lib/usage";

const FREE_GENERATION_LIMIT = 3;

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ message: "Sign in to view usage." }, { status: 401 });
  }

  const user = getOrCreateUsageUser(userId);

  return NextResponse.json({
    generationCount: user.generationCount,
    generationsRemaining: Math.max(FREE_GENERATION_LIMIT - user.generationCount, 0),
    limit: FREE_GENERATION_LIMIT,
  });
}
