import { REST, Routes } from "discord.js";
import { config } from "./config.js";
import { commands } from "./commands/index.js";

const body = commands.map((c) => c.data.toJSON());
const rest = new REST({ version: "10" }).setToken(config.token);

const data = (await rest.put(
  Routes.applicationGuildCommands(config.clientId, config.guildId),
  { body },
)) as unknown[];

console.log(`Registered ${data.length} command(s) to guild ${config.guildId}.`);
