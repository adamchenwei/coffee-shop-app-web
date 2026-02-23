# OpenClaw Local AI Agent - Tools Context v1

## Overview
OpenClaw is a self-hosted, open-source AI agent that runs locally and connects to messaging platforms (Telegram, WhatsApp, Discord, iMessage). It is conversation-first, meaning you interact through natural language rather than complex configuration files.

- **Project Repository**: https://github.com/openclaw/openclaw
- **Documentation**: https://docs.molt.bot / https://openclaw.ai
- **Configuration Format**: Markdown files in plain text
- **Runtime**: Node.js 22+

---

## System Requirements

- **Node.js**: 22 or newer (required)
- **Package Manager**: npm (bundled with Node) or pnpm 10.23.0+
- **Operating System**: macOS, Linux, Windows (WSL2 recommended)
- **Network**: Internet access for model APIs and installer downloads
- **Storage**: ~500MB for installation, additional for sessions/memory

---

## Environment Validation

Before starting any development or setup:

```bash
# Verify Node.js version (must be 22+)
node --version

# Use nvm if needed
source ~/.nvm/nvm.sh && nvm use

# Verify npm is available
npm --version

# Check git is installed
git --version

# Verify GitHub CLI is authenticated
gh auth status
```

---

## Installation

### Official Installer (Recommended)
```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

The installer automatically:
- Detects your operating system
- Installs Node.js and git if missing
- Performs global npm install
- Launches the interactive terminal UI (TUI) for onboarding

### Manual npm Install
```bash
npm install -g openclaw
```

### Post-Installation Verification
```bash
# Verify installation
openclaw --version

# Run diagnostic
openclaw doctor

# Check if gateway is running (default port 18789)
lsof -i :18789
```

---

## Directory Structure

After installation, OpenClaw creates the following structure:

```
~/.openclaw/                          # State directory (OPENCLAW_STATE_DIR)
├── openclaw.json                     # Main configuration (OPENCLAW_CONFIG_PATH)
├── credentials/                      # Auth profiles (encrypted)
│   └── profiles.json                 # Auth profile store
├── workspace/                        # Default agent workspace
│   ├── AGENTS.md                     # Agent identity
│   ├── IDENTITY.md                   # User identity
│   ├── USER.md                       # User context
│   ├── SOUL.md                       # Agent personality
│   ├── TOOLS.md                      # Tool documentation
│   ├── MEMORY.md                     # Memory index
│   └── memory/                       # Memory documents
├── agents/                           # Per-agent state
│   └── main/                         # Main agent
│       └── sessions/                 # Session transcripts (*.jsonl)
└── logs/                             # Log files (if file logging enabled)
```

### macOS Service Files
```
~/Library/LaunchAgents/bot.molt.gateway.plist
```

### Linux Service Files
```
~/.config/systemd/user/openclaw-gateway.service
```

---

## Onboarding Wizard

Run the onboarding wizard after installation:

```bash
openclaw onboard
```

### QuickStart Mode (Default)
Uses sensible defaults:
- Local gateway (loopback bind)
- Port 18789
- Token auth (auto-generated)
- Tailscale off
- Allowlist DM policy for Telegram/WhatsApp

### Advanced Mode
Prompts for every configuration option.

---

## Configuration

### API Keys and Credentials

**CRITICAL**: Store all API keys in environment variables or the encrypted credentials store. Never hardcode keys.

Required credentials (depending on your setup):
- **LLM Provider API Key**: OpenAI, Anthropic (Claude), Google (Gemini), or local model endpoint
- **Telegram Bot Token**: Obtain from @BotFather on Telegram
- **WhatsApp/Discord Tokens**: If using those platforms
- **Additional Service API Keys**: For skills like web search, email, etc.

**Agent should read keys from**: `_agent-guide/app-user-input/context/app-user-accounts-and-keys.md`

### Model Providers

Supported providers:
- **Google Gemini**: OAuth or API key authentication
- **OpenAI**: API key authentication
- **Anthropic Claude**: API key authentication (recommended for complex reasoning)
- **Local Models**: Ollama, llama.cpp, or compatible endpoints

Example model selection:
- `gemini-3-flash`: Fast, general purpose
- `claude-3-sonnet`: Complex reasoning tasks
- `gpt-4o`: Balance of speed and capability

---

## Running OpenClaw

### Start Gateway
```bash
openclaw start
```

### Stop Gateway
```bash
openclaw stop
```

### Check Status
```bash
openclaw status
```

### Access Control UI
Open in browser: `http://127.0.0.1:18789/`

---

## Skills Configuration

Skills are tools the bot can use to perform specific tasks (email, file management, web search, etc.).

### Setup Skills
During onboarding or manually:
```bash
openclaw skills setup
```

### Skills Directory
Skills are stored as a folder of tools the bot can access. Configure via the onboarding wizard or by editing workspace files.

---

## Process Management

### Development
```bash
openclaw start --foreground  # Run in foreground for debugging
```

### Production (macOS)
```bash
# Load LaunchAgent
launchctl load ~/Library/LaunchAgents/bot.molt.gateway.plist

# Unload
launchctl unload ~/Library/LaunchAgents/bot.molt.gateway.plist

# Check status
launchctl list | grep openclaw
```

### Production (Linux)
```bash
# Enable and start service
systemctl --user enable openclaw-gateway
systemctl --user start openclaw-gateway

# Check status
systemctl --user status openclaw-gateway

# View logs
journalctl --user -u openclaw-gateway -f
```

---

## Messaging Platform Setup

### Telegram
1. Open Telegram and search for @BotFather
2. Start chat and run `/newbot`
3. Follow prompts to create your bot
4. Copy the bot token
5. Paste token during OpenClaw onboarding or in config

### WhatsApp / Discord / iMessage
Follow similar OAuth or token-based authentication during onboarding wizard.

---

## Troubleshooting

### Command Not Found
```bash
# Add npm global bin to PATH
export PATH="$HOME/.npm-global/bin:$PATH"
```

### Permission Errors
```bash
npm config set prefix ~/.npm-global
```

### Port Already in Use
```bash
lsof -i :18789
# Kill conflicting process or change port in config
```

### Run Diagnostics
```bash
openclaw doctor
```

---

## Security Guidelines

- **Never commit API keys** to version control
- Use environment variables or encrypted credential store
- Run gateway on loopback (127.0.0.1) unless explicitly needed
- Enable token authentication for gateway access
- Regularly rotate API keys
- Review agent memory files for sensitive data exposure

---

## Version Management

- **Version file**: `package.json` (if extending OpenClaw) or check installed version
- **Check version**: `openclaw --version`
- **Update**: `npm update -g openclaw`

---

## Build & Development (For Contributors)

If working on OpenClaw source:

```bash
# Clone repository
git clone https://github.com/openclaw/openclaw.git
cd openclaw

# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Development mode
npm run dev
```

---

## Testing

- Unit tests: Standard Jest or Vitest framework
- E2E tests: Validate full onboarding and agent execution
- Include nvm setup: `source ~/.nvm/nvm.sh && nvm use && npm test`

---

## Logging & Monitoring

- Log files: `~/.openclaw/logs/` (if file logging enabled)
- Structured JSON logging for production
- Use `openclaw logs` to view recent activity
- Include request IDs for tracing

---

## Common Commands Reference

| Command | Description |
|---------|-------------|
| `curl -fsSL https://openclaw.ai/install.sh \| bash` | Install OpenClaw |
| `openclaw onboard` | Run onboarding wizard |
| `openclaw start` | Start the gateway |
| `openclaw stop` | Stop the gateway |
| `openclaw status` | Check gateway status |
| `openclaw doctor` | Run diagnostics |
| `openclaw --version` | Check installed version |
| `openclaw logs` | View recent logs |
| `openclaw skills setup` | Configure skills |

---

## Related Documentation

- System Requirements: https://deepwiki.com/openclaw/openclaw/2.1-system-requirements
- Installation Methods: https://deepwiki.com/openclaw/openclaw/2.2-installation-methods
- Onboarding Wizard: https://deepwiki.com/openclaw/openclaw/2.3-onboarding-wizard
- macOS App Installation: https://deepwiki.com/openclaw/openclaw/2.4-macos-app-installation
- Gateway Troubleshooting: https://deepwiki.com/openclaw/openclaw/14.3-common-issues
