import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { NextResponse } from "next/server";

// Handle case where auth is not initialized (no database configured)
const handler = auth 
  ? toNextJsHandler(auth)
  : {
      GET: async () => {
        return NextResponse.json(
          { error: "Authentication not configured. Please set DATABASE_URL." },
          { status: 503 }
        );
      },
      POST: async () => {
        return NextResponse.json(
          { error: "Authentication not configured. Please set DATABASE_URL." },
          { status: 503 }
        );
      },
    };

export const { GET, POST } = handler;
