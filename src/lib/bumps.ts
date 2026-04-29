import { db } from "./db.js";

export type BumpState = {
  guild_id: string;
  channel_id: string;
  next_bump_at: number;
};

export type LeaderboardRow = {
  user_id: string;
  count: number;
};

export function recordBump(guildId: string, userId: string, bumpedAt: number): void {
  db.prepare(
    "INSERT INTO bumps (guild_id, user_id, bumped_at) VALUES (?, ?, ?)",
  ).run(guildId, userId, bumpedAt);
}

export function setBumpState(
  guildId: string,
  channelId: string,
  nextBumpAt: number,
): void {
  db.prepare(
    `INSERT INTO bump_state (guild_id, channel_id, next_bump_at)
     VALUES (?, ?, ?)
     ON CONFLICT(guild_id) DO UPDATE SET
       channel_id = excluded.channel_id,
       next_bump_at = excluded.next_bump_at`,
  ).run(guildId, channelId, nextBumpAt);
}

export function getAllBumpStates(): BumpState[] {
  return db
    .prepare("SELECT guild_id, channel_id, next_bump_at FROM bump_state")
    .all() as BumpState[];
}

export function getLeaderboard(guildId: string, limit = 10): LeaderboardRow[] {
  return db
    .prepare(
      `SELECT user_id, COUNT(*) AS count
       FROM bumps WHERE guild_id = ?
       GROUP BY user_id
       ORDER BY count DESC
       LIMIT ?`,
    )
    .all(guildId, limit) as LeaderboardRow[];
}
