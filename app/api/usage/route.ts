export const dynamic = "force-dynamic";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const FREE_GENERATION_LIMIT = 1;
const USAGE_KEY = "ageLensUsage";

type AgeLensUsage = {
  generations?: number;
  updatedAt?: string;
};

type UsageMetadata = {
  [USAGE_KEY]?: AgeLensUsage;
};

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const usage = await getUserUsage(userId);

  return NextResponse.json(toUsageResponse(usage.generations));
}

export async function POST() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const metadata = user.privateMetadata as UsageMetadata;
  const currentGenerations = normalizeUsage(
    metadata[USAGE_KEY]?.generations
  );

  if (currentGenerations >= FREE_GENERATION_LIMIT) {
    return NextResponse.json(
      {
        allowed: false,
        ...toUsageResponse(currentGenerations)
      },
      { status: 402 }
    );
  }

  const nextGenerations = currentGenerations + 1;

  await client.users.updateUserMetadata(userId, {
    privateMetadata: {
      ...user.privateMetadata,
      [USAGE_KEY]: {
        generations: nextGenerations,
        updatedAt: new Date().toISOString()
      }
    }
  });

  return NextResponse.json({
    allowed: true,
    ...toUsageResponse(nextGenerations)
  });
}

async function getUserUsage(userId: string) {
  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const metadata = user.privateMetadata as UsageMetadata;

  return {
    generations: normalizeUsage(metadata[USAGE_KEY]?.generations)
  };
}

function toUsageResponse(used: number) {
  return {
    used,
    limit: FREE_GENERATION_LIMIT,
    remaining: Math.max(0, FREE_GENERATION_LIMIT - used)
  };
}

function normalizeUsage(value: unknown) {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, value)
    : 0;
}
