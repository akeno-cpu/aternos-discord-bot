const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('players')
        .setDescription('Show online players on the Minecraft server'),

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
            const result = await aternosManager.getPlayers();

            if (!result.success) {
                const embed = new EmbedBuilder()
                    .setTitle('❌ Error Getting Players')
                    .setDescription(result.message)
                    .setColor(0xff0000)
                    .setTimestamp();

                return await interaction.editReply({ embeds: [embed] });
            }

            const embed = new EmbedBuilder()
                .setTitle('👥 Online Players')
                .setColor(0x00ff00)
                .setTimestamp();

            if (result.count === 0) {
                embed.setDescription('No players are currently online.');
                embed.setColor(0xffaa00);
            } else {
                embed.setDescription(`**${result.count}** player(s) currently online:`);
                
                // Format player list
                const playerList = result.players.map(player => {
                    // Handle different player data formats
                    if (typeof player === 'string') {
                        return `• ${player}`;
                    } else if (player.name) {
                        return `• ${player.name}`;
                    } else {
                        return `• ${JSON.stringify(player)}`;
                    }
                }).join('\n');

                embed.addFields({ name: 'Players', value: playerList, inline: false });
            }

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error in players command:', error);

            const embed = new EmbedBuilder()
                .setTitle('❌ Error Getting Players')
                .setDescription('An unexpected error occurred while getting the player list.')
                .setColor(0xff0000)
                .addFields(
                    { name: 'Error', value: error.message, inline: false }
                )
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        }
    },
};
