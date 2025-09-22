const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(prompt) {
    return new Promise((resolve) => {
        rl.question(prompt, resolve);
    });
}

async function setup() {
    console.log('🎮 University Minecraft Discord Bot Setup');
    console.log('==========================================\n');

    console.log('This script will help you set up the bot configuration.\n');

    try {
        // Check if .env already exists
        if (fs.existsSync('.env')) {
            const overwrite = await question('.env file already exists. Overwrite? (y/N): ');
            if (overwrite.toLowerCase() !== 'y' && overwrite.toLowerCase() !== 'yes') {
                console.log('Setup cancelled.');
                rl.close();
                return;
            }
        }

        console.log('Please provide the following information:\n');

        // Discord configuration
        console.log('📱 Discord Bot Configuration:');
        const discordToken = await question('Discord Bot Token: ');
        const discordClientId = await question('Discord Client ID: ');
        const discordGuildId = await question('Discord Server ID (Guild ID): ');

        console.log('\n🍪 Aternos Configuration:');
        console.log('To get your Aternos cookies:');
        console.log('1. Go to https://aternos.org/server/');
        console.log('2. Open browser developer tools (F12)');
        console.log('3. Go to Storage/Application tab');
        console.log('4. Find ATERNOS_SESSION and ATERNOS_SERVER cookies\n');

        const aternosSession = await question('ATERNOS_SESSION cookie: ');
        const aternosServer = await question('ATERNOS_SERVER cookie: ');

        // Create .env file
        const envContent = `# Discord Bot Configuration
DISCORD_TOKEN=${discordToken}
DISCORD_CLIENT_ID=${discordClientId}
DISCORD_GUILD_ID=${discordGuildId}

# Aternos Configuration
ATERNOS_SESSION=${aternosSession}
ATERNOS_SERVER=${aternosServer}

# Bot Configuration
PREFIX=!
LOG_LEVEL=info
`;

        fs.writeFileSync('.env', envContent);

        console.log('\n✅ Configuration saved to .env file!');
        console.log('\n🚀 Next steps:');
        console.log('1. Make sure your Discord bot has the necessary permissions');
        console.log('2. Run: npm install');
        console.log('3. Run: npm start');
        console.log('\n📖 For more information, check the README.md file');

    } catch (error) {
        console.error('❌ Setup failed:', error.message);
    } finally {
        rl.close();
    }
}

setup();
