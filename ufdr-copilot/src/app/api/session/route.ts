import { NextResponse } from "next/server";

export const dynamic = 'force-static';

export async function POST(req: Request) {
  const { officerId } = await req.json();
  // Basic validation
  if (!officerId || officerId.length < 3) {
    return NextResponse.json({ ok: false, error: "Invalid Officer ID" }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true });
  // Secure cookie (HTTP-only). In dev, secure=false prevents warning.
  const isProd = process.env.NODE_ENV === "production";
  res.cookies.set({
    name: "ufdr_session",
    value: `sid_${Date.now()}_${officerId}`,
    httpOnly: true,
    sameSite: "strict",
    secure: isProd,
    path: "/",
    maxAge: 60 * 60 * 2, // 2 hours
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: "ufdr_session",
    value: "",
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}