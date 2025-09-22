const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('configure')
        .setDescription('Configure Aternos credentials for the bot')
        .addStringOption(option =>
            option.setName('session')
                .setDescription('Your ATERNOS_SESSION cookie value')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('server')
                .setDescription('Your ATERNOS_SERVER cookie value')
                .setRequired(true)),

    async execute(interaction, aternosManager) {
        const sessionCookie = interaction.options.getString('session');
        const serverCookie = interaction.options.getString('server');

        try {
            // Set the credentials
            aternosManager.setCredentials(sessionCookie, serverCookie);

            // Test the credentials by trying to get server status
            const statusResult = await aternosManager.getServerStatus();

            if (statusResult.success) {
                const embed = new EmbedBuilder()
                    .setTitle('✅ Configuration Successful')
                    .setDescription('Your Aternos credentials have been configured successfully!')
                    .setColor(0x00ff00)
                    .addFields(
                        { name: 'Server Status', value: statusResult.status, inline: true },
                        { name: 'Players Online', value: `${statusResult.players}/${statusResult.maxPlayers}`, inline: true },
                        { name: 'Server Version', value: statusResult.version, inline: true }
                    )
                    .setFooter({ text: 'You can now use /start, /stop, and /status commands' })
                    .setTimestamp();

                await interaction.reply({ embeds: [embed], ephemeral: true });
            } else {
                throw new Error('Failed to verify credentials with Aternos');
            }
        } catch (error) {
            console.error('Configuration error:', error);

            const embed = new EmbedBuilder()
                .setTitle('❌ Configuration Failed')
                .setDescription('Failed to configure Aternos credentials. Please check your cookies and try again.')
                .setColor(0xff0000)
                .addFields(
                    { name: 'Error', value: error.message, inline: false },
                    { name: 'Help', value: 'Make sure you copied the cookies correctly from your browser', inline: false }
                )
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    },
};
