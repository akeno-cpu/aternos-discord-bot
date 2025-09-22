const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Check the current status of the Minecraft server'),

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

        await interaction.deferReply();

        try {
            const result = await aternosManager.getServerStatus();

            if (!result.success) {
                const embed = new EmbedBuilder()
                    .setTitle('❌ Error Getting Status')
                    .setDescription(result.message)
                    .setColor(0xff0000)
                    .setTimestamp();

                return await interaction.editReply({ embeds: [embed] });
            }

            // Determine color based on status
            let color = 0x808080; // Gray for unknown
            let statusEmoji = '❓';

            switch (result.status.toLowerCase()) {
                case 'online':
                    color = 0x00ff00;
                    statusEmoji = '🟢';
                    break;
                case 'offline':
                case 'stopped':
                    color = 0xff0000;
                    statusEmoji = '🔴';
                    break;
                case 'starting':
                    color = 0xffaa00;
                    statusEmoji = '🟡';
                    break;
                case 'stopping':
                    color = 0xff6600;
                    statusEmoji = '🟠';
                    break;
                case 'loading':
                    color = 0x0099ff;
                    statusEmoji = '🔵';
                    break;
            }

            const embed = new EmbedBuilder()
                .setTitle(`${statusEmoji} Server Status`)
                .setColor(color)
                .setTimestamp()
                .addFields(
                    { name: 'Status', value: result.status.charAt(0).toUpperCase() + result.status.slice(1), inline: true },
                    { name: 'Players Online', value: `${result.players}/${result.maxPlayers}`, inline: true },
                    { name: 'Version', value: result.version, inline: true }
                );

            // Add MOTD if available and not empty
            if (result.motd && result.motd.trim() !== '' && result.motd !== 'No MOTD') {
                embed.addFields({ name: 'MOTD', value: result.motd, inline: false });
            }

            // Add last check time
            if (result.lastCheck) {
                embed.setFooter({ text: `Last checked: ${result.lastCheck.toLocaleTimeString()}` });
            }

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in status command:', error);

            const embed = new EmbedBuilder()
                .setTitle('❌ Error Getting Status')
                .setDescription('An unexpected error occurred while checking server status.')
                .setColor(0xff0000)
                .addFields(
                    { name: 'Error', value: error.message, inline: false }
                )
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        }
    },
};
