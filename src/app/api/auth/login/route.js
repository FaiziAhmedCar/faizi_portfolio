import { NextResponse } from "next/server";
import { getDb } from "../../../../lib/mongodb";
import { ensureSeeded } from "../../../../lib/seed";
import {
  verifyPassword,
  signSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
} from "../../../../lib/auth";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const db = await getDb();
    await ensureSeeded(db);

    const admin = await db
      .collection("admins")
      .findOne({ email: String(email).trim().toLowerCase() });

    if (!admin || !verifyPassword(String(password), admin.passwordHash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      email: admin.email,
      role: admin.role || "admin",
    });

    const response = NextResponse.json({
      user: { email: admin.email, role: admin.role || "admin" },
    });
    response.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return response;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
