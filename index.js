import { RefreshingAuthProvider } from '@twurple/auth';
import { Bot, createBotCommand } from '@twurple/easy-bot';
import { promises as fs } from 'fs';
import credentials from './credentials.js';

// from https://twurple.js.org/docs/examples/chat/basic-bot.html

const clientId = credentials.CLIENT_ID;
// const accessToken = credentials.ACCESS_TOKEN; // we will read this from file instead
const clientSecret = credentials.CLIENT_SECRET;
// const refreshToken = credentials.REFRESH_TOKEN; // we will read this from file instead

const tokenData = JSON.parse(await fs.readFile('./.tokens/tokens.125328655.json', 'utf-8'));

const authProvider = new RefreshingAuthProvider(
    {
        clientId,
        clientSecret
    }
);

authProvider.onRefresh(async (userId, newTokenData) => await fs.writeFile(`./.tokens/tokens.${userId}.json`, JSON.stringify(newTokenData, null, 4), 'utf-8'));

await authProvider.addUserForToken(tokenData, ['chat']);

const bot = new Bot({
    authProvider,
    channels: ['edman3d'],
    commands: [
        createBotCommand('dice', (params, { reply }) => {
            const diceRoll = Math.floor(Math.random() * 6) + 1;
            reply(`You rolled a ${diceRoll}`);
        }),
        createBotCommand('slap', (params, { userName, say }) => {
            say(`${userName} slaps ${params.join(' ')} around a bit with a large trout`);
        })
    ]
});










