import {GoogleGenAI} from '@google/genai';
import 'dotenv/config'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});

const prompt = 'what can i wear in a party';
const model = 'gemini-3.1-flash-lite';
const TOKEN_LIMIT = 100; // your threshold

async function main() {
    const { totalTokens } = await ai.models.countTokens({ model, contents: prompt });
    console.log('Token Count:', totalTokens);

    if (totalTokens > TOKEN_LIMIT) {
        console.log(`Prompt exceeds limit (${TOKEN_LIMIT} tokens). Aborting.`);
        return;
    }

    const response = await ai.models.generateContent({ model, contents: prompt ,
        config:{
            // systemInstruction: "explain answer in detail min 100 words"
            // thinkingConfig:{
            //     includeThoughts: true,
            //     thinkingBudget: 100
            // }
            temperature: 0.1
        }
    });
    // console.log(response.candidates?.[0]?.content);
    
    console.log(response.text);
}

main();
