import { users } from "@/shared/lib/db/schema"
import { loadEnvConfig } from "@next/env"
import { eq } from "drizzle-orm"

interface NewUser{ 
    name: string
    email: string
}

async function main(user: NewUser){
    loadEnvConfig(process.cwd())
    const { db }=await import("@/shared/lib/db")

    try{
        const inserted=await db.insert(users).values(user).returning({ userId: users.id, userName: users.name })
        console.log(inserted)
        return await db.select().from(users).where(eq(users.email, user.email))
    } finally{
        await db.$client.end()
    }
}

const user: NewUser={
    name: "Nick",
    email: "ogonannikita52@gmail.com"
}

main(user)
    .then(console.log)
    .catch((error: unknown)=>{
        console.error(error)
        process.exitCode=1
    })