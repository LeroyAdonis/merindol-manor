import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db, isDatabaseConfigured } from "@/lib/db";

// Only initialize auth if database is configured
export const auth = isDatabaseConfigured() && db
  ? betterAuth({
      database: drizzleAdapter(db, {
        provider: "pg",
      }),
      emailAndPassword: {
        enabled: true,
      },
      session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
      },
      trustedOrigins: [process.env.BETTER_AUTH_URL || "http://localhost:3000"],
    })
  : null;

export type Session = typeof auth extends { $Infer: { Session: { session: infer S } } } ? S : never;
export type User = typeof auth extends { $Infer: { Session: { user: infer U } } } ? U : never;
