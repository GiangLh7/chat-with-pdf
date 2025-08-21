import type { Config } from 'drizzle-kit'
import * as dotevn from 'dotenv'

dotevn.config({
  path: '.env.local'
});

export default {
  dialect: 'postgresql',
  schema: './lib/db/schema.ts',
  dbCredentials: {
    url: process.env.DATABASE_URL!
  }
} as Config;