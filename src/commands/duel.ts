import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  MessageFlags,
} from "discord.js";
import { getCooldown, setCooldown } from "../lib/cooldown.js";
import { pick, fill, duel } from "../lib/persona.js";

const COOLDOWN_MS = 5 * 60 * 1000;

export const data = new SlashCommandBuilder()
  .setName("duel")
  .setDescription("Challenge another member to a duel.")
  .addUserOption((o) =>
    o.setName("opponent").setDescription("The accused.").setRequired(true),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  const challenger = interaction.user;
  const opponent = interaction.options.getUser("opponent", true);

  if (opponent.id === challenger.id) {
    await interaction.reply({ content: duel.rejectSelf, flags: MessageFlags.Ephemeral });
    return;
  }
  if (opponent.id === interaction.client.user.id) {
    await interaction.reply({ content: duel.rejectMe, flags: MessageFlags.Ephemeral });
    return;
  }
  if (opponent.bot) {
    await interaction.reply({ content: duel.rejectBot, flags: MessageFlags.Ephemeral });
    return;
  }

  const remaining = getCooldown("duel", challenger.id);
  if (remaining > 0) {
    await interaction.reply({
      content: duel.cooldown(Math.ceil(remaining / 1000)),
      flags: MessageFlags.Ephemeral,
    });
    return;
  }
  setCooldown("duel", challenger.id, COOLDOWN_MS);

  const winner = Math.random() < 0.5 ? challenger : opponent;
  const loser = winner.id === challenger.id ? opponent : challenger;

  const opening = fill(pick(duel.openings), {
    a: `<@${challenger.id}>`,
    b: `<@${opponent.id}>`,
  });
  const verdict = fill(pick(duel.verdicts), {
    winner: `<@${winner.id}>`,
    loser: `<@${loser.id}>`,
  });

  await interaction.reply({
    content: `${opening}\n${verdict}`,
    allowedMentions: { users: [challenger.id, opponent.id] },
  });
}
