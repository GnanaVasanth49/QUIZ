import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY,  // Only the API key is needed
  baseURL: "https://openrouter.ai/api/v1",  // OpenRouter's base URL
  dangerouslyAllowBrowser: true,  // If you're using this in a browser-based environment
});

export const fetchGPTResponse = async (
  systemInstruction,
  userInstruction,
  model = "GPT-4.1"  // Updated model name to GPT-4.1 or any valid model from OpenRouter
) => {
  try {
    const response = await openai.chat.completions.create({
      model: model,
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user", content: userInstruction },
      ],
      max_tokens: 2000,
      response_format: {
        type: "json_object",
      },
    });

    console.log(response);

    const gptResponse = response.choices[0].message.content;
    console.log(gptResponse);
    const jsonObject = JSON.parse(gptResponse);
    console.log(jsonObject);

    if (jsonObject === null) {
      console.error("Error parsing JSON object");
      return { error: "Error parsing JSON object." };
    } else {
      return jsonObject;
    }
  } catch (error) {
    console.error("Error generating response:", error);
    return { error: `Error generating response: ${error}` };  // Fixed template string
  }
};
