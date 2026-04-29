import { Client, Events, Message } from "discord.js";
import { recordBump, setBumpState } from "../lib/bumps.js";
import {
  BUMP_COOLDOWN_MS,
  scheduleBumpReminder,
} from "../lib/bumpScheduler.js";

const DISBOARD_BOT_ID = "302050872383242240";

export function registerBumpWatcher(client: Client): void {
  client.on(Events.MessageCreate, (message) => {
    if (message.author.id !== DISBOARD_BOT_ID) return;
    if (!message.guild) return;
    if (!isBumpSuccess(message)) return;

    const bumper = message.interactionMetadata?.user;
    if (!bumper) {
      console.warn(
        `Bump success in ${message.guild.id} but interactionMetadata.user missing.`,
      );
      return;
    }

    const bumpedAt = Date.now();
    const nextBumpAt = bumpedAt + BUMP_COOLDOWN_MS;

    try {
      recordBump(message.guild.id, bumper.id, bumpedAt);
      setBumpState(message.guild.id, message.channel.id, nextBumpAt);
    } catch (err) {
      console.error(
        `Failed to persist bump for guild ${message.guild.id}:`,
        err,
      );
      return;
    }

    console.log(
      `Bump recorded: user ${bumper.id} in guild ${message.guild.id}.`,
    );

    scheduleBumpReminder(
      client,
      message.guild.id,
      message.channel.id,
      nextBumpAt,
    );
  });
}

function isBumpSuccess(message: Message): boolean {
  return message.embeds.some(
    (e) => e.description?.includes("Bump done") ?? false,
  );
}
