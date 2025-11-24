# Bad Words API

## Overview
This is a simple Node.js Express API that checks if words exist in a profanity/bad words database. The API provides a single endpoint to verify if a given word is considered inappropriate.

**Current State:** Running and functional on Replit (November 24, 2025)

## Project Structure
```
.
├── index.js          # Main Express server
├── DirtyWords.json   # Database of inappropriate words
├── package.json      # Node.js dependencies
└── README.md         # Project README
```

## API Endpoints

### GET /check
Check if a word is in the bad words list.

**Query Parameters:**
- `word` (required): The word to check

**Response:**
```json
{
  "result": true  // true if word is in the list, false otherwise
}
```

**Error Response:**
```json
{
  "error": "Parâmetro 'word' é obrigatório"
}
```

**Examples:**
- `/check?word=test` → `{"result": false}`
- `/check?word=damn` → `{"result": true}`

## Technical Details

### Dependencies
- **express**: ^4.18.2 - Web framework

### Configuration
- **Port:** 5000 (configurable via PORT environment variable)
- **Host:** 0.0.0.0 (required for Replit)
- **Runtime:** Node.js 20

### Data Source
The `DirtyWords.json` file contains a list of inappropriate words in various languages. Each record has:
- `word`: The word itself
- `language`: Language code (e.g., "en" for English)

## Development

### Running Locally
```bash
npm install
node index.js
```

The API will start on port 5000.

### Workflow
The "Start API" workflow automatically runs `node index.js` and exposes the API on port 5000.

## Recent Changes (November 24, 2025)
- Configured for Replit environment
- Updated port from 3000 to 5000
- Added 0.0.0.0 host binding for Replit proxy support
- Installed Node.js 20 runtime
- Created .gitignore for Node.js projects
- Configured deployment settings

## Deployment
The API is configured for deployment using Replit's autoscale deployment target, suitable for stateless API endpoints.
