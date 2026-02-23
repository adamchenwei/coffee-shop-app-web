# User Accounts and API Keys Configuration

This file references a `.env` file for secure credential storage.

---

## Instructions for AI Agent

When setting up or configuring applications that require API keys or account credentials:

1. **Read credentials from**: `.env` file in this same folder (`_agent-guide/app-user-input/context/.env`)
2. **Reference template**: See `.env.example` for available variables and descriptions
3. If a required key is missing in `.env`, ask the user to add it
4. Never hardcode keys directly in application code - use environment variables

---

## File Locations

| File | Purpose | Git Status |
|------|---------|------------|
| `.env` | Actual credentials (user fills in) | **Ignored** (never committed) |
| `.env.example` | Template with placeholders & descriptions | Committed |

---

## Setup Instructions

```bash
# Copy template to create your .env file
cp .env.example .env

# Edit .env and fill in your actual credentials
```

---

## Loading Credentials

In your application, load from the `.env` file:

```bash
# Bash: source the file
source _agent-guide/app-user-input/context/.env

# Or use dotenv in Node.js
```
