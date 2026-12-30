# Aternos Discord Bot

A Discord bot for managing your Aternos Minecraft server directly from your Discord server. Users can start, stop, and monitor the server using simple slash commands.

## 🎮 Features

- **Start/Stop Server**: Start and stop your Aternos Minecraft server with `/start` and `/stop` commands
- **Real-time Status**: Check server status, player count, and version with `/status`
- **Player Management**: See who's online with `/players` command
- **Auto-notifications**: Get notified when the server comes online or goes offline
- **Secure Configuration**: Easy setup with Aternos credentials via `/configure`
- **University-friendly**: Designed specifically for university Discord servers

## 🚀 Quick Start

### Prerequisites

- Node.js 16.0 or higher
- A Discord server (your university's server)
- An Aternos account with a Minecraft server
- Basic knowledge of Discord bot setup

### 1. Create a Discord Bot

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name (e.g., "University Minecraft Bot")
3. Go to the "Bot" section and click "Add Bot"
4. Copy the bot token  
5. Note down the Application ID (Client ID)
6. Under "Privileged Gateway Intents", enable "Message Content Intent"

### 2. Set Up Bot Permissions

1. Go to the "OAuth2" > "URL Generator" section
2. Select scopes: `bot` and `applications.commands`
3. Select bot permissions:
   - Send Messages
   - Use Slash Commands
   - Embed Links
   - Read Message History
4. Copy the generated URL and open it in your browser
5. Select your university Discord server and authorize the bot

### 3. Get Aternos Credentials

1. Go to your [Aternos server page](https://aternos.org/server/)
2. Make sure you're logged in
3. Open browser developer tools (F12)
4. Go to the "Storage" tab (Firefox) or "Application" tab (Chrome)
5. Find and copy these cookie values:
   - `ATERNOS_SESSION` 
   - `ATERNOS_SERVER` 

### 4. Install and Configure

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd aternos-discord-bot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment file and fill in your details:
   ```bash
   copy env.example .env
   ```

4. Edit `.env` with your credentials:
   ```env
   DISCORD_TOKEN=your_discord_bot_token_here
   DISCORD_CLIENT_ID=your_discord_client_id_here
   DISCORD_GUILD_ID=your_university_discord_server_id_here
   ATERNOS_SESSION=your_aternos_session_cookie_here
   ATERNOS_SERVER=your_aternos_server_cookie_here
   ```

### 5. Run the Bot

```bash
npm start
```

The bot will automatically register slash commands and be ready to use!

## 📋 Commands

| Command | Description |
|---------|-------------|
| `/configure` | Set up your Aternos credentials |
| `/start` | Start the Minecraft server |
| `/stop` | Stop the Minecraft server |
| `/status` | Check server status and information |
| `/players` | Show currently online players |
| `/help` | Display help information |

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DISCORD_TOKEN` | Your Discord bot token | ✅ |
| `DISCORD_CLIENT_ID` | Your Discord application ID | ✅ |
| `DISCORD_GUILD_ID` | Your university Discord server ID | ✅ |
| `ATERNOS_SESSION` | Aternos session cookie | ✅ |
| `ATERNOS_SERVER` | Aternos server cookie | ✅ |

### Getting Discord Server ID

1. Enable Developer Mode in Discord (User Settings > Advanced > Developer Mode)
2. Right-click on your server name
3. Select "Copy Server ID"

## 🚨 Important Notes

### Aternos Terms of Service

⚠️ **Warning**: Aternos prohibits automated access to their website. While many users successfully use such bots, there's a risk of account suspension. Use at your own risk.

### Security

- Keep your bot token and Aternos cookies secure
- Never share your `.env` file or commit it to version control
- Regularly update your Aternos cookies if they expire

### Server Management

- Server start/stop operations may take several minutes
- Use `/status` to check the current server state
- The bot will notify you when operations complete

## 🛠️ Development

### Project Structure

```
src/
├── index.js              # Main bot file
├── aternos/
│   └── aternosManager.js # Aternos API interactions
└── commands/
    ├── configure.js      # Configure credentials
    ├── start.js          # Start server
    ├── stop.js           # Stop server
    ├── status.js         # Check status
    ├── players.js        # List players
    └── help.js           # Help command
```

### Running in Development

```bash
npm run dev
```

This uses nodemon for automatic restarts during development.

## 🔄 Deployment

### Option 1: Local Server

Run the bot on a university server or personal computer that's always online.

### Option 2: Cloud Hosting

Deploy to cloud platforms like:
- Heroku
- Railway
- DigitalOcean
- AWS EC2
- Koyeb

Make sure to set all environment variables in your hosting platform.

#### Deploy on Koyeb

This bot is a Discord worker, so deploy it as a **worker** service rather than a web service. A public port is not required.

1. Push this repository to GitHub.
2. In Koyeb, create a **new service** and select the GitHub repository.
3. Select **Docker** as the build method. The included `Dockerfile` builds and starts the bot.
4. Set the service type to **Worker**.
5. Add these secrets as environment variables:
   - `DISCORD_TOKEN`
   - `DISCORD_CLIENT_ID`
   - `DISCORD_GUILD_ID`
   - `ATERNOS_SESSION`
   - `ATERNOS_SERVER`
6. Deploy with the default instance size and set the instance regions as needed.

The Aternos variables are optional if you configure them later with `/configure`, but they are recommended for unattended deployments. Leave the HTTP/port configuration unset.

### Option 3: VPS

Deploy to a VPS for better reliability and control.

## 🐛 Troubleshooting

### Bot Not Responding

1. Check if the bot is online in Discord
2. Verify the bot has proper permissions
3. Check console logs for errors

### Commands Not Working

1. Ensure slash commands are registered (restart the bot)
2. Check if the bot has "Use Slash Commands" permission
3. Verify the guild ID is correct

### Aternos Errors

1. Update your Aternos cookies (they expire periodically)
2. Check if your Aternos server is accessible
3. Verify your Aternos account is in good standing

## 📞 Support

For issues specific to this bot, check the GitHub issues or contact the bot administrator.

For general Discord bot help, refer to the [Discord.js documentation](https://discord.js.org/#/docs).

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚖️ Disclaimer

This bot is for educational purposes and university use. Users are responsible for complying with Aternos's terms of service and any applicable laws. The developers are not responsible for any account suspensions or other consequences of using this bot.
