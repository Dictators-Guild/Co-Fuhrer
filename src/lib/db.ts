import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const DB_PATH = "data/cofuhrer.db";
mkdirSync(dirname(DB_PATH), { recursive: true });

export const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS bumps (
    id INTEGER PRIMARY KEY,
    guild_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    bumped_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_bumps_guild_user ON bumps(guild_id, user_id);

  CREATE TABLE IF NOT EXISTS bump_state (
    guild_id TEXT PRIMARY KEY,
    channel_id TEXT NOT NULL,
    next_bump_at INTEGER NOT NULL
  );
`);
