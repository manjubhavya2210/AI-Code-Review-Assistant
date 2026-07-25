const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

async function test() {
    try {
        console.log("Starting Gemini test...");

        console.log(
            "Key prefix:",
            process.env.GEMINI_API_KEY
                ? process.env.GEMINI_API_KEY.substring(0, 8)
                : "NOT FOUND"
        );

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
        });

        console.log("SDK initialized.");

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Say hello in one sentence.",
        });

        console.log("Response received:");
        console.log(response.text);
    } catch (err) {
        console.error("ERROR:");
        console.error(err);
    }
}

test();