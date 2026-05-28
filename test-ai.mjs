import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  console.log("GOOGLE_GENERATIVE_AI_API_KEY:", process.env.GOOGLE_GENERATIVE_AI_API_KEY ? "Loaded" : "Missing");
  
  try {
    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: "You are a helpful assistant.",
      messages: [{ role: "user", content: "Hi" }],
      maxOutputTokens: 1024,
    });
    
    let text = "";
    for await (const chunk of result.textStream) {
      text += chunk;
      process.stdout.write(chunk);
    }
    console.log("\nSuccess!");
  } catch (error) {
    console.error("Error occurred:", error);
  }
}

main();
