const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Get help and information about the bot commands'),

    async execute(interaction, aternosManager) {
        const embed = new EmbedBuilder()
            .setTitle('🎮 University Minecraft Bot Help')
            .setDescription('Here are all the available commands for managing your Aternos Minecraft server:')
            .setColor(0x0099ff)
            .setTimestamp()
            .addFields(
                {
                    name: '🔧 `/configure`',
                    value: 'Configure your Aternos credentials (session and server cookies)',
                    inline: false
                },
                {
                    name: '🚀 `/start`',
                    value: 'Start the Minecraft server',
                    inline: false
                },
                {
                    name: '🛑 `/stop`',
                    value: 'Stop the Minecraft server',
                    inline: false
                },
                {
                    name: '📊 `/status`',
                    value: 'Check the current server status and information',
                    inline: false
                },
                {
                    name: '👥 `/players`',
                    value: 'Show currently online players',
                    inline: false
                },
                {
                    name: '❓ `/help`',
                    value: 'Show this help message',
                    inline: false
                }
            )
            .addFields(
                {
                    name: '📋 Setup Instructions',
                    value: '1. Use `/configure` to set your Aternos cookies\n2. Use `/start` to start the server\n3. Use `/status` to check server status\n4. Use `/stop` to stop the server when done',
                    inline: false
                },
                {
                    name: '🍪 How to Get Aternos Cookies',
                    value: '1. Go to your Aternos server page\n2. Open browser developer tools (F12)\n3. Go to Storage/Application tab\n4. Find ATERNOS_SESSION and ATERNOS_SERVER cookies\n5. Copy their values',
                    inline: false
                },
                {
                    name: '⚠️ Important Notes',
                    value: '• Keep your cookies secure and private\n• The bot respects Aternos\'s terms of service\n• Server operations may take a few minutes\n• Use `/status` to check current server state',
                    inline: false
                }
            )
            .setFooter({ text: 'Made for University Discord Server' });

        await interaction.reply({ embeds: [embed] });
    },
};
