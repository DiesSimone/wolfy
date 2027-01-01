import 'dotenv/config'
import {
    REST,
    Routes,
    Client,
    Events,
    GatewayIntentBits,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    MessageFlags,
} from 'discord.js'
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
    },
    {
        name: 'trap',
        description: 'Will you survive or perish?'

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
    if (interaction.isButton()) {
        const [game, playerId, door] = interaction.customId.split(':');
        if (game !== 'trap') return;

        if (interaction.user.id !== playerId) {
            await interaction.reply({
                content: 'This is not your game.',
                flags: MessageFlags.Ephemeral,
            });
            return;
        }

        await interaction.update({
            content: `You chose Door ${door}.`,
            components: [],
        });

        return;
    }

    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'ping') {
        await interaction.reply('Stop distrubing me, you filthy human.');
    } else if (interaction.commandName === 'wolfy') {
        await interaction.reply('Thinking...');
        const text = interaction.options.getString('text', true);
        const reply = await contactWolfy(text)
        await sendLongReply(interaction, reply)
    } else if (interaction.commandName === 'research') {
        await interaction.reply('Thinking...');
        const text = interaction.options.getString('text', true);
        const reply = await research(text);
        await interaction.editReply(reply);
    } else if (interaction.commandName === 'trap') {
        const row = new ActionRowBuilder();
        const winningDoor = getRandomInt(1,3)
        for (let door = 1; door <= 3; door++) {
            const button = new ButtonBuilder()
                .setCustomId(`trap:${interaction.user.id}:${door}`)
                .setLabel(`Door ${door}`)
                .setStyle(ButtonStyle.Primary);

            row.addComponents(button);
        }

        await interaction.reply({
            content: 'Choose a door.',
            components: [row],
        });
    }
});

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function sendLongReply(interaction, text) {
    const chunks = await splitReport(text);

    for (let index = 0; index < chunks.length; index++) {
        const chunk = chunks[index];

        if (index === 0) {
            await interaction.editReply(chunk);
        } else {
            await interaction.channel.send(chunk);
        }
    }
}

async function splitReport(text) {
    const chunks = [];

    while (text.length > 2000) {
        let end = text.lastIndexOf('\n', 2000);
        if (end < 1000) end = text.lastIndexOf(' ', 2000);
        if (end < 1000) end = 2000;

        const previous = text.charCodeAt(end - 1);
        if (previous >= 0xD800 && previous <= 0xDBFF) end--;

        chunks.push(text.slice(0, end));
        text = text.slice(end);
    }

    if (text) chunks.push(text);
    return chunks;
}

client.login(TOKEN);