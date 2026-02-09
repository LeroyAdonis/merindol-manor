import { z } from 'zod';

/**
 * Environment variable validation schema
 * Validates all required environment variables at startup
 */
const envSchema = z.object({
  // Database
  DATABASE_URL: z.string()
    .url()
    .refine(
      (url) => url.startsWith('postgresql://') || url.startsWith('postgres://'),
      'DATABASE_URL must be a valid PostgreSQL connection string'
    ),
  
  // Better Auth
  BETTER_AUTH_SECRET: z.string()
    .min(32, 'BETTER_AUTH_SECRET must be at least 32 characters')
    .refine(
      (val) => process.env.NODE_ENV !== 'production' || 
               !val.includes('development') && 
               !val.includes('change-in-production'),
      'BETTER_AUTH_SECRET must be changed for production'
    ),
  
  BETTER_AUTH_URL: z.string().url(),
  
  // Public environment variables
  NEXT_PUBLIC_BETTER_AUTH_URL: z.string().url().optional(),
  
  // Node environment
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

/**
 * Validated environment variables
 * Throws error if validation fails
 */
export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
  NEXT_PUBLIC_BETTER_AUTH_URL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  NODE_ENV: process.env.NODE_ENV,
});

// Export individual validated variables for convenience
export const {
  DATABASE_URL,
  BETTER_AUTH_SECRET,
  BETTER_AUTH_URL,
  NEXT_PUBLIC_BETTER_AUTH_URL,
  NODE_ENV,
} = env;
