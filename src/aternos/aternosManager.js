const axios = require('axios');

class AternosManager {
    constructor() {
        this.baseURL = 'https://aternos.org';
        this.serverStatus = 'unknown';
        this.lastStatusCheck = null;
        this.statusCheckInterval = 30000; // 30 seconds
        
        // Initialize with environment variables if available
        this.sessionCookie = process.env.ATERNOS_SESSION;
        this.serverCookie = process.env.ATERNOS_SERVER;
        
        // Start periodic status checking
        this.startStatusMonitoring();
    }

    /**
     * Set Aternos credentials (cookies)
     */
    setCredentials(sessionCookie, serverCookie) {
        this.sessionCookie = sessionCookie;
        this.serverCookie = serverCookie;
        console.log('✅ Aternos credentials updated');
    }

    /**
     * Get HTTP headers with cookies for Aternos requests
     */
    getHeaders() {
        if (!this.sessionCookie || !this.serverCookie) {
            throw new Error('Aternos credentials not configured. Please use /configure command first.');
        }

        return {
            'Cookie': `ATERNOS_SESSION=${this.sessionCookie}; ATERNOS_SERVER=${this.serverCookie}`,
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'application/json, text/plain, */*',
            'Accept-Language': 'en-US,en;q=0.9',
            'Accept-Encoding': 'gzip, deflate, br',
            'Referer': 'https://aternos.org/server/',
            'Origin': 'https://aternos.org',
            'X-Requested-With': 'XMLHttpRequest',
            'Sec-Fetch-Dest': 'empty',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Site': 'same-origin',
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache'
        };
    }

    /**
     * Check if credentials are configured
     */
    hasCredentials() {
        return !!(this.sessionCookie && this.serverCookie);
    }

    /**
     * Start the Minecraft server
     */
    async startServer() {
        try {
            console.log('🚀 Starting Aternos server...');
            
            const response = await axios.post(
                `${this.baseURL}/ajax/server/start`,
                {},
                {
                    headers: this.getHeaders(),
                    timeout: 30000
                }
            );

            if (response.data && response.data.success !== false) {
                console.log('✅ Server start command sent successfully');
                return {
                    success: true,
                    message: '🚀 Server is starting! This may take a few minutes...',
                    status: 'starting'
                };
            } else {
                console.error('❌ Failed to start server:', response.data);
                return {
                    success: false,
                    message: '❌ Failed to start server. Please check your credentials or try again later.',
                    status: 'error'
                };
            }
        } catch (error) {
            console.error('❌ Error starting server:', error.message);
            if (error.response && error.response.status === 403) {
                return {
                    success: false,
                    message: '❌ Access denied. Please check your Aternos cookies - they may be expired or invalid.',
                    status: 'error'
                };
            }
            return {
                success: false,
                message: '❌ Error starting server: ' + error.message,
                status: 'error'
            };
        }
    }

    /**
     * Stop the Minecraft server
     */
    async stopServer() {
        try {
            console.log('🛑 Stopping Aternos server...');
            
            const response = await axios.post(
                `${this.baseURL}/ajax/server/stop`,
                {},
                {
                    headers: this.getHeaders(),
                    timeout: 30000
                }
            );

            if (response.data && response.data.success !== false) {
                console.log('✅ Server stop command sent successfully');
                return {
                    success: true,
                    message: '🛑 Server is stopping...',
                    status: 'stopping'
                };
            } else {
                console.error('❌ Failed to stop server:', response.data);
                return {
                    success: false,
                    message: '❌ Failed to stop server. Please check your credentials or try again later.',
                    status: 'error'
                };
            }
        } catch (error) {
            console.error('❌ Error stopping server:', error.message);
            if (error.response && error.response.status === 403) {
                return {
                    success: false,
                    message: '❌ Access denied. Please check your Aternos cookies - they may be expired or invalid.',
                    status: 'error'
                };
            }
            return {
                success: false,
                message: '❌ Error stopping server: ' + error.message,
                status: 'error'
            };
        }
    }

    /**
     * Get server status and information
     */
    async getServerStatus() {
        try {
            console.log('📊 Checking server status...');
            
            const response = await axios.get(
                `${this.baseURL}/ajax/server/status`,
                {
                    headers: this.getHeaders(),
                    timeout: 15000
                }
            );

            const data = response.data;
            this.serverStatus = data.status || 'unknown';
            this.lastStatusCheck = new Date();

            return {
                success: true,
                status: this.serverStatus,
                players: data.players || 0,
                maxPlayers: data.maxPlayers || 20,
                version: data.version || 'Unknown',
                motd: data.motd || 'No MOTD',
                lastCheck: this.lastStatusCheck
            };
        } catch (error) {
            console.error('❌ Error getting server status:', error.message);
            if (error.response && error.response.status === 403) {
                return {
                    success: false,
                    message: '❌ Access denied. Please check your Aternos cookies - they may be expired or invalid.',
                    status: 'error'
                };
            }
            return {
                success: false,
                message: '❌ Error getting server status: ' + error.message,
                status: 'error'
            };
        }
    }

    /**
     * Get list of online players
     */
    async getPlayers() {
        try {
            const response = await axios.get(
                `${this.baseURL}/ajax/server/players`,
                {
                    headers: this.getHeaders(),
                    timeout: 15000
                }
            );

            return {
                success: true,
                players: response.data.players || [],
                count: response.data.players ? response.data.players.length : 0
            };
        } catch (error) {
            console.error('❌ Error getting players:', error.message);
            if (error.response && error.response.status === 403) {
                return {
                    success: false,
                    message: '❌ Access denied. Please check your Aternos cookies - they may be expired or invalid.',
                    players: [],
                    count: 0
                };
            }
            return {
                success: false,
                message: '❌ Error getting player list: ' + error.message,
                players: [],
                count: 0
            };
        }
    }

    /**
     * Start periodic status monitoring
     */
    startStatusMonitoring() {
        setInterval(async () => {
            if (this.hasCredentials()) {
                try {
                    await this.getServerStatus();
                } catch (error) {
                    console.error('❌ Error in status monitoring:', error.message);
                }
            }
        }, this.statusCheckInterval);
    }

    /**
     * Get cached status
     */
    getCachedStatus() {
        return {
            status: this.serverStatus,
            lastCheck: this.lastStatusCheck,
            hasCredentials: this.hasCredentials()
        };
    }
}

module.exports = AternosManager;
