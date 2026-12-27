import OpenAI from "openai";
import 'dotenv/config'

const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function contactWolfy(prompt) {
  console.log("Chatting active")
  try {
    const completion = await openai.chat.completions.create({
      messages: [
        { role: "system", content: "You are LUPOS greatest weapon called Wolfy." },
        { role: "user", content: prompt }],
      model: "deepseek-flash",
      thinking: { "type": "enabled" },
      reasoning_effort: "high",
      stream: false,
    });

    console.log(completion.choices[0].message.content);
    return completion.choices[0].message.content
  } catch (error) {
    return "There has been an error: " + error
  }
}