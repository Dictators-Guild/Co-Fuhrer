import {
  Client,
  Collection,
  Events,
  GatewayIntentBits,
  MessageFlags,
} from "discord.js";
import { config } from "./config.js";
import { commands as commandModules } from "./commands/index.js";
import { registerBumpWatcher } from "./events/bumpWatcher.js";
import { rearmAllReminders } from "./lib/bumpScheduler.js";

const commands = new Collection<string, (typeof commandModules)[number]>();
for (const command of commandModules) {
  commands.set(command.data.name, command);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once(Events.ClientReady, (c) => {
  console.log(`Ready. Logged in as ${c.user.tag}.`);
  rearmAllReminders(c);
});

registerBumpWatcher(client);

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`Error in /${interaction.commandName}:`, error);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: "Command failed.",
        flags: MessageFlags.Ephemeral,
      });
    } else {
      await interaction.reply({
        content: "Command failed.",
        flags: MessageFlags.Ephemeral,
      });
    }
  }
});

client.login(config.token);
