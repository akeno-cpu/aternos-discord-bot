const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('start')
        .setDescription('Start the Minecraft server'),

    async execute(interaction, aternosManager) {
        // Check if credentials are configured
        if (!aternosManager.hasCredentials()) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Not Configured')
                .setDescription('The bot has not been configured yet. Please use `/configure` first.')
                .setColor(0xff0000)
                .setTimestamp();

            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        // Defer reply since starting server might take time
        await interaction.deferReply();

        try {
            const result = await aternosManager.startServer();

            const embed = new EmbedBuilder()
                .setTitle('🚀 Server Start Command')
                .setColor(result.success ? 0x00ff00 : 0xff0000)
                .setDescription(result.message)
                .setTimestamp();

            if (result.success) {
                embed.addFields(
                    { name: 'Status', value: 'Starting...', inline: true },
                    { name: 'Note', value: 'Use `/status` to check the current server status', inline: false }
                );
            }

            await interaction.editReply({ embeds: [embed] });

            // If successful, start monitoring for completion
            if (result.success) {
                setTimeout(async () => {
                    try {
                        const statusResult = await aternosManager.getServerStatus();
                        if (statusResult.success && statusResult.status === 'online') {
                            const completionEmbed = new EmbedBuilder()
                                .setTitle('✅ Server is Online!')
                                .setDescription('🎮 The Minecraft server is now ready to play!')
                                .setColor(0x00ff00)
                                .addFields(
                                    { name: 'Status', value: 'Online', inline: true },
                                    { name: 'Players', value: `${statusResult.players}/${statusResult.maxPlayers}`, inline: true },
                                    { name: 'Version', value: statusResult.version, inline: true }
                                )
                                .setTimestamp();

                            await interaction.followUp({ embeds: [completionEmbed] });
                        }
                    } catch (error) {
                        console.error('Error checking server completion:', error);
                    }
                }, 120000); // Check after 2 minutes
            }
        } catch (error) {
            console.error('Error in start command:', error);

            const embed = new EmbedBuilder()
                .setTitle('❌ Error Starting Server')
                .setDescription('An unexpected error occurred while starting the server.')
                .setColor(0xff0000)
                .addFields(
                    { name: 'Error', value: error.message, inline: false }
                )
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        }
    },
};
