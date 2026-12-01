import { loadEnvConfig } from "@next/env"
import { sql } from "drizzle-orm"

async function main(){
    loadEnvConfig(process.cwd())

    const { db }=await import("@/shared/lib/db")

    const result=await db.execute(sql`
        SELECT
        1 AS connected,
        current_database() AS database,
        current_user AS db_user,
        NOW() AS checked_at
    `)

    console.log(result.rows)
}

main()
    .then(()=>process.exit(0))
    .catch((error)=>{
        console.error(error)
        process.exit(1)
    })