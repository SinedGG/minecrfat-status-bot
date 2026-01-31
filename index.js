require('dotenv').config()
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');
const util = require('minecraft-server-util');


const UPDATE_INTERVAL = 30000;

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});


let toggle = false;

async function updateStatus() {
    try {
        const result = await util.status(process.env.MC_HOST, parseInt(process.env.MC_PORT), { timeout: 5000 });

        const online = result.players.online;

        toggle = !toggle;

        if (online > 0) {
            if (toggle) {
                client.user.setPresence({
                    status: 'online',
                    activities: [{
                        name: `👀 ${online} гравців онлайн`,
                        type: ActivityType.Watching
                    }]
                });
            } else {
                client.user.setPresence({
                    status: 'online',
                    activities: [{
                        name: `🌍 ${process.env.MC_HOST}`,
                        type: ActivityType.Playing
                    }]
                });
            }

        }

        else {
            if (toggle) {
                client.user.setPresence({
                    status: 'idle',
                    activities: [{
                        name: '💤 Сервер чекає гравців',
                        type: ActivityType.Watching
                    }]
                });
            } else {
                client.user.setPresence({
                    status: 'idle',
                    activities: [{
                        name: `🌍 ${process.env.MC_HOST}`,
                        type: ActivityType.Playing
                    }]
                });
            }

        }

    } catch (err) {
        client.user.setPresence({
            status: 'dnd',
            activities: [{
                name: '🔴 Сервер офлайн',
                type: ActivityType.Watching
            }]
        });

    }
}

client.once('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}`);
    updateStatus();
    setInterval(updateStatus, UPDATE_INTERVAL);
});


client.login(process.env.DISCORD_TOKEN);
