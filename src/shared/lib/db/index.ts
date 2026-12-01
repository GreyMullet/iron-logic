import { drizzle } from 'drizzle-orm/node-postgres'

const DB_URL=process.env.DATABASE_URL

if (!DB_URL){
    throw new Error("no db url")
}

export const db=drizzle(DB_URL)