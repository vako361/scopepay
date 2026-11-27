import postgres from "@prisma/orm-postgres/runtime"; // prisma-8 engine, which manages connection pools and SQL/ORM requests
import { contractFromJson } from "@prisma/orm-postgres/static" // mutates static json table into runtime object 
import type { Contract } from "../prisma/contract.d" //contract emit generated types for TS
import contractJson from "../prisma/contract.json"  // genereted by contract emit, JSON stucture for tabes and connections

const contract = contractFromJson(contractJson) as Contract // connecting Json stucture and TS types in one code

function createPrismaClient() {
    const url = process.env.DATABASE_URL
    if(!url){
      throw new Error("DATABASE_URL is nოt defined in .env")
    }
     
    return postgres({
       contract,
       url, 
    })
}
 // dynamic typeization and prepearing global memory
type DbClient = ReturnType<typeof createPrismaClient>

const globalForPrisma = globalThis as unknown as {
    db: DbClient | undefined
}

export const db = globalForPrisma.db ?? createPrismaClient()

if(process.env.NODE_ENV !== 'production'){
    globalForPrisma.db = db
}