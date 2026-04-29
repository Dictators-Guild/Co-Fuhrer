import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  MessageFlags,
} from "discord.js";
import { getLeaderboard } from "../lib/bumps.js";

export const data = new SlashCommandBuilder()
  .setName("bumps")
  .setDescription("Show the Disboard bump leaderboard.");

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guildId) {
    await interaction.reply({
      content: "Guild only.",
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  const rows = getLeaderboard(interaction.guildId);
  if (rows.length === 0) {
    await interaction.reply("No bumps recorded yet.");
    return;
  }

  const lines = rows.map(
    (r, i) => `${i + 1}. <@${r.user_id}> — ${r.count}`,
  );
  await interaction.reply({
    content: `**Bump leaderboard**\n${lines.join("\n")}`,
    allowedMentions: { users: [] },
  });
}
