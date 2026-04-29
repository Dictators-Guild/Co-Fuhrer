import { Client } from "discord.js";
import { getAllBumpStates } from "./bumps.js";

export const BUMP_COOLDOWN_MS = 2 * 60 * 60 * 1000;

const timers = new Map<string, NodeJS.Timeout>();

export function scheduleBumpReminder(
  client: Client,
  guildId: string,
  channelId: string,
  nextBumpAt: number,
): void {
  const existing = timers.get(guildId);
  if (existing) clearTimeout(existing);

  const remaining = Math.max(0, nextBumpAt - Date.now());
  const timer = setTimeout(async () => {
    timers.delete(guildId);
    try {
      const channel = await client.channels.fetch(channelId);
      if (channel && "send" in channel) {
        await channel.send("Bump available. `/bump` now.");
      }
    } catch (err) {
      console.error(`bump reminder failed for guild ${guildId}:`, err);
    }
  }, remaining);
  timers.set(guildId, timer);
}

export function rearmAllReminders(client: Client): void {
  for (const state of getAllBumpStates()) {
    scheduleBumpReminder(
      client,
      state.guild_id,
      state.channel_id,
      state.next_bump_at,
    );
  }
}
