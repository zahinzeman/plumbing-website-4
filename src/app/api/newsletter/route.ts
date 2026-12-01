import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = String(body.email || "").trim().toLowerCase();

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Optional external webhook / newsletter provider configured via env
    if (process.env.NEWSLETTER_WEBHOOK_URL) {
      await fetch(process.env.NEWSLETTER_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, subscribedAt: new Date().toISOString() }),
      });
    } else {
      // Persist locally in .data/subscribers.json during dev/self-host
      const file = path.join(process.cwd(), ".data", "subscribers.json");
      await fs.mkdir(path.dirname(file), { recursive: true });
      let list: Array<{ email: string; subscribedAt: string }> = [];
      try {
        list = JSON.parse(await fs.readFile(file, "utf-8"));
      } catch {
        list = [];
      }
      if (!list.some((item) => item.email === email)) {
        list.push({ email, subscribedAt: new Date().toISOString() });
        await fs.writeFile(file, JSON.stringify(list, null, 2), "utf-8");
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Newsletter subscription error:", err);
    return NextResponse.json(
      { error: "Unable to subscribe right now." },
      { status: 500 }
    );
  }
}
