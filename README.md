# Tavily + Mistral Agent (CLI)

A Node.js CLI agent powered by LangChain and Mistral that can:
- chat in a terminal session,
- perform Tavily web searches,
- send emails using Gmail via Nodemailer.

## Project Flow (End-to-End)

1. App starts from `index.js` and loads environment variables using `dotenv`.
2. Two tools are registered for the agent:
	 - `webSearchTool` -> calls Tavily search in `services/webSearch.service.js`.
	 - `emailTool` -> sends email via Nodemailer in `services/mail.service.js`.
3. A LangChain agent is created with model `mistral-small-latest`.
4. CLI chat loop begins:
	 - You type a message.
	 - Message is added to conversation history.
	 - Agent decides whether to answer directly or call one of the tools.
	 - Final response is printed in terminal.
5. Typing `exit` closes the session.

## Folder Structure

```text
.
|-- index.js
|-- services/
|   |-- mail.service.js
|   `-- webSearch.service.js
|-- package.json
|-- tavily.md
`-- README.md
```

## Environment Variables (.env structure)

Create a `.env` file in the project root with this structure:

```env
# Required for Mistral model calls
MISTRAL_API_KEY=your_mistral_api_key

# Required for Tavily search tool
TAVILY_KEY=your_tavily_api_key

# Required for Gmail sender account
EMAIL_USER=your_email@gmail.com
GOOGLE_APP_PASSWORD=your_16_char_gmail_app_password
```

Notes:
- `GOOGLE_APP_PASSWORD` is not your normal Gmail password. Use a Gmail App Password.
- `EMAIL_USER` should match the Gmail account used to generate the app password.

## Setup Guide

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment file

Create `.env` in the root and paste the variables shown above.

### 3. Start the app

```bash
npm start
```

You should see:
- `Mistral AI Chat Session Started`
- `Type 'exit' to quit.`

## How to Use

In terminal chat, enter prompts like:
- "Find latest updates on Node.js 22 and summarize in 5 bullet points."
- "Search top AI newsletters this week."
- "Send an email to someone@example.com with a short update."

The agent will call tools automatically when needed.

## Service Details

### Web Search Service
- File: `services/webSearch.service.js`
- Uses `@tavily/core` with `TAVILY_KEY`.
- Accepts:
	- `query` (string)
	- `search_depth` (`basic`, `advanced`, `fast`, `ultra-fast`)
- Invalid depth values fall back to `basic`.

### Mail Service
- File: `services/mail.service.js`
- Uses Nodemailer Gmail transporter.
- Auth from:
	- `EMAIL_USER`
	- `GOOGLE_APP_PASSWORD`
- Sends email with `to`, `subject`, `html` (and optional `text`).

## Troubleshooting

- `Email Transporter verification failed`
	- Check `EMAIL_USER` and `GOOGLE_APP_PASSWORD`.
	- Ensure app password is generated from the same Gmail account.

- Tavily search errors
	- Verify `TAVILY_KEY` is valid and active.

- Model/auth errors from Mistral
	- Verify `MISTRAL_API_KEY`.

## Scripts

From `package.json`:

```json
{
	"scripts": {
		"start": "node index.js"
	}
}
```
