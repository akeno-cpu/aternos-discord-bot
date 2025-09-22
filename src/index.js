const { Client, GatewayIntentBits, Collection, Events, REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import our Aternos manager
const AternosManager = require('./aternos/aternosManager');

class UniversityMinecraftBot {
    constructor() {
        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent
            ]
        });

        this.commands = new Collection();
        this.aternosManager = new AternosManager();

        this.setupEventHandlers();
        this.loadCommands();
    }

    setupEventHandlers() {
        this.client.once(Events.ClientReady, readyClient => {
            console.log(`✅ Bot is ready! Logged in as ${readyClient.user.tag}`);
            console.log(`🎮 Serving ${readyClient.guilds.cache.size} guild(s)`);
            
            // Set bot status
            this.client.user.setActivity('Minecraft Server Management', { type: 'PLAYING' });
        });

        this.client.on(Events.InteractionCreate, async interaction => {
            if (!interaction.isChatInputCommand()) return;

            const command = this.commands.get(interaction.commandName);

            if (!command) {
                console.error(`No command matching ${interaction.commandName} was found.`);
                return;
            }

            try {
                await command.execute(interaction, this.aternosManager);
            } catch (error) {
                console.error(error);
                const errorMessage = {
                    content: '❌ There was an error while executing this command!',
                    ephemeral: true
                };

                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp(errorMessage);
                } else {
                    await interaction.reply(errorMessage);
                }
            }
        });

        this.client.on(Events.Error, error => {
            console.error('Discord client error:', error);
        });
    }

    loadCommands() {
        const commandsPath = path.join(__dirname, 'commands');
        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

        for (const file of commandFiles) {
            const filePath = path.join(commandsPath, file);
            const command = require(filePath);
            
            if ('data' in command && 'execute' in command) {
                this.commands.set(command.data.name, command);
                console.log(`✅ Loaded command: ${command.data.name}`);
            } else {
                console.log(`⚠️  The command at ${filePath} is missing a required "data" or "execute" property.`);
            }
        }
    }

    async registerSlashCommands() {
        const commands = [];
        
        // Convert command collection to array for registration
        for (const [name, command] of this.commands) {
            commands.push(command.data.toJSON());
        }

        const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

        try {
            console.log(`🔄 Started refreshing ${commands.length} application (/) commands.`);

            // Register commands for the specific guild (university server)
            const data = await rest.put(
                Routes.applicationGuildCommands(process.env.DISCORD_CLIENT_ID, process.env.DISCORD_GUILD_ID),
                { body: commands }
            );

            console.log(`✅ Successfully reloaded ${data.length} application (/) commands.`);
        } catch (error) {
            console.error('❌ Error registering slash commands:', error);
        }
    }

    async start() {
        try {
            // Register slash commands first
            await this.registerSlashCommands();
            
            // Login to Discord
            await this.client.login(process.env.DISCORD_TOKEN);
        } catch (error) {
            console.error('❌ Failed to start bot:', error);
            process.exit(1);
        }
    }

    async stop() {
        console.log('🛑 Shutting down bot...');
        await this.client.destroy();
    }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 Received SIGINT, shutting down gracefully...');
    if (global.bot) {
        await global.bot.stop();
    }
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\n🛑 Received SIGTERM, shutting down gracefully...');
    if (global.bot) {
        await global.bot.stop();
    }
    process.exit(0);
});

// Start the bot
const bot = new UniversityMinecraftBot();
global.bot = bot;

// Check for required environment variables
const requiredEnvVars = ['DISCORD_TOKEN', 'DISCORD_CLIENT_ID', 'DISCORD_GUILD_ID'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
    console.error('❌ Missing required environment variables:', missingEnvVars.join(', '));
    console.error('📝 Please copy env.example to .env and fill in the required values');
    process.exit(1);
}

bot.start().catch(console.error);
