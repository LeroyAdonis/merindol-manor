import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "./schema";

// Use a mock URL for development if DATABASE_URL is not configured
const databaseUrl = process.env.DATABASE_URL || "";

// Only create real connection if DATABASE_URL is properly configured
const isValidDatabaseUrl = databaseUrl && !databaseUrl.includes("user:password@host");

// Create Neon HTTP client with configuration (or null for development without DB)
const sql = isValidDatabaseUrl 
  ? neon(databaseUrl, {
      fetchOptions: {
        cache: 'no-store',
      },
    })
  : null;

// Create Drizzle instance (may be null in development without DB)
export const db = sql ? drizzle(sql, { schema }) : null as any;

// Helper to check if DB is available
export const isDatabaseConfigured = () => isValidDatabaseUrl;
