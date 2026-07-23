# Gen AI with JS

A Node.js project that integrates with Google's Gemini AI to generate content using the `@google/genai` SDK.

## What This Project Does

- Connects to the **Gemini API** using an API key stored in environment variables
- Counts the tokens of a prompt before sending it to the model
- Enforces a **token limit** — if the prompt exceeds the limit, the request is aborted
- Generates a response from the **Gemini model** with a configured temperature setting

## Tech Stack

- Node.js (ES Modules)
- [@google/genai](https://www.npmjs.com/package/@google/genai)
- [dotenv](https://www.npmjs.com/package/dotenv)

## Setup

1. Clone the repository
   ```bash
   git clone https://github.com/Utkarsh9696/Gen-AI-with-JS.git
   cd Gen-AI-with-JS
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Gemini API key
   ```
   GEMINI_API_KEY=<your_api_key>
   ```

4. Run the project
   ```bash
   npm run dev
   ```

## How It Works

1. A prompt is defined in `index.js`
2. The token count of the prompt is checked against a `TOKEN_LIMIT`
3. If within the limit, the prompt is sent to the Gemini model
4. The generated response is printed to the console
