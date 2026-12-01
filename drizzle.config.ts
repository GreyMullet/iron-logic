import { loadEnvConfig } from '@next/env'
import { defineConfig } from 'drizzle-kit'

loadEnvConfig(process.cwd())

const databaseUrl=process.env.DATABASE_URL

if (!databaseUrl){
    throw new Error('DATABASE_URL is not defined')
}

export default defineConfig({
    schema: './src/shared/lib/db/schema.ts',
    out: './drizzle',
    dialect: 'postgresql',
    dbCredentials: {
        url: databaseUrl
    }
})