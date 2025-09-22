const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('stop')
        .setDescription('Stop the Minecraft server'),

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

        // Defer reply since stopping server might take time
        await interaction.deferReply();

        try {
            const result = await aternosManager.stopServer();

            const embed = new EmbedBuilder()
                .setTitle('🛑 Server Stop Command')
                .setColor(result.success ? 0xffaa00 : 0xff0000)
                .setDescription(result.message)
                .setTimestamp();

            if (result.success) {
                embed.addFields(
                    { name: 'Status', value: 'Stopping...', inline: true },
                    { name: 'Note', value: 'Use `/status` to check the current server status', inline: false }
                );
            }

            await interaction.editReply({ embeds: [embed] });

            // If successful, start monitoring for completion
            if (result.success) {
                setTimeout(async () => {
                    try {
                        const statusResult = await aternosManager.getServerStatus();
                        if (statusResult.success && (statusResult.status === 'offline' || statusResult.status === 'stopped')) {
                            const completionEmbed = new EmbedBuilder()
                                .setTitle('✅ Server is Offline')
                                .setDescription('🔌 The Minecraft server has been stopped successfully.')
                                .setColor(0xffaa00)
                                .addFields(
                                    { name: 'Status', value: 'Offline', inline: true }
                                )
                                .setTimestamp();

                            await interaction.followUp({ embeds: [completionEmbed] });
                        }
                    } catch (error) {
                        console.error('Error checking server completion:', error);
                    }
                }, 30000); // Check after 30 seconds
            }
        } catch (error) {
            console.error('Error in stop command:', error);

            const embed = new EmbedBuilder()
                .setTitle('❌ Error Stopping Server')
                .setDescription('An unexpected error occurred while stopping the server.')
                .setColor(0xff0000)
                .addFields(
                    { name: 'Error', value: error.message, inline: false }
                )
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        }
    },
};
