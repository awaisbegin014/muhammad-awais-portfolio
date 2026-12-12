import { NextResponse, type NextRequest } from "next/server";

import { answers, isTopic } from "@/data/answers";

/** Answers the questions in the hero, so the request shown there is a real one. */
export function GET(request: NextRequest) {
  const topic = request.nextUrl.searchParams.get("topic");
  const headers = { "Cache-Control": "no-store" };
  if (!isTopic(topic)) {
    return NextResponse.json({ error: "Unknown topic." }, { status: 400, headers });
  }
  return NextResponse.json({ answer: answers[topic] }, { headers });
}
