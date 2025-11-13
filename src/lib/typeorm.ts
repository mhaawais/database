import "reflect-metadata";
import { DataSource } from "typeorm";
import { User, Post } from "@/db/entities/models";

// --- only for SQLite path creation ---
import fs from "fs";
import path from "path";
const dbFile = path.resolve(process.cwd(), "var", "data", "dev.db");
fs.mkdirSync(path.dirname(dbFile), { recursive: true });
// -------------------------------------

let ds: DataSource | undefined;

export async function getDataSource() {
  if (ds?.isInitialized) return ds;

  ds = new DataSource({
    type: "better-sqlite3",      // or postgres if you configured pg
    database: dbFile,
    entities: [User, Post],
    synchronize: true,           // dev only
    logging: false,
  });

  await ds.initialize();
  return ds;
}
