import 'dotenv/config'
import { REST, Routes } from 'discord.js'
import { Client, Events, GatewayIntentBits } from 'discord.js'
import { contactWolfy } from './deepseek.js'
import { research } from './exa.js'
const TOKEN = process.env.TOKEN
const CLIENT_ID = process.env.CLIENT_ID

const commands = [
    {
        name: 'ping',
        description: 'Replies with Pong!',
    },
    {
        name: 'wolfy',
        description: 'Talk with Wolfy.',
        options: [{
            name: 'text',
            description: 'text now or gay',
            type: 3,
            required: true,
        },
        ]
    },
    {
        name: 'research',
        description: 'Search on the web with wolfy!',
        options: [{
            name: 'text',
            description: 'so... what do you want me to search?',
            type: 3,
            required: true,
        },
        ]
    }
];

const rest = new REST({ version: '10' }).setToken(TOKEN);

try {
    console.log('Started refreshing application (/) commands.');

    await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });

    console.log('Successfully reloaded application (/) commands.');
} catch (error) {
    console.error(error);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on(Events.ClientReady, readyClient => {
    console.log(`Logged in as ${readyClient.user.tag}!`);
});

client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'ping') {
        await interaction.reply('Stop distrubing me, you filthy human.');
    } else if (interaction.commandName === 'wolfy') {
        await interaction.reply('Thinking...');

        const text = interaction.options.getString('text', true);
        const reply = await contactWolfy(text);

        await interaction.editReply(reply);

    } else if (interaction.commandName === 'research') {
        await interaction.reply('Thinking...');

        const text = interaction.options.getString('text', true);
        const reply = await research(text);

        await interaction.editReply(reply);
    }
});

client.login(TOKEN);