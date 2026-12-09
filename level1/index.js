import express from "express";
import { GoogleGenAI } from "@google/genai";
import { ChatGoogle } from "@langchain/google";
import { ChatGroq } from "@langchain/groq"

import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


// *Gemini SDK
// const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_API_KEY,
// });


// *Streams
// const main = async () => {
//   const response = await ai.models.generateContentStream({
//     model: "gemini-3.5-flash-lite",
//     contents: "Hello",
//     stream: true,
//   })
//   for await (const chunk of response) {
//     console.log(chunk.text);
//   }
// }
// main();


// *By Default
// const main = async () => {
//   const response = await ai.models.generateContent({
//     model: "gemini-3.5-flash-lite",
//     contents: "Hello",
//   })
//   console.log(response.text);
// }
// main();



// *Project -> (Simple Chatbot)
// app.post("/chat", async (req, res) => {
//   try {
//     const { prompt } = req.body;

//     const response = await ai.interactions.create({
//       model: "gemini-3.5-flash-lite",
//       input: prompt
//     });

//     res.status(200).json({
//       response: response.output_text
//     });

//   } catch (error) {
//     console.error("Error processing request:", error);
//     res.status(500).json({ error: "An error occurred while processing the request." });
//   }
// })



// *LangChain


//* 1) Gemini

const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  temperature: 0.7,
  maxOutputTokens: 100,
});

app.post("/chat", async (req, res) => { 
  try {
    const { prompt } = req.body;
    const response = await model.invoke([
      {
        role: "system",
        content: "You are Chatbot made by Junaid Ahmed"
      },
      {
        role: "human",
        content: prompt
      }
    ]);

    res.status(200).json({ response: response.content });

  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).json({ error: "An error occurred while processing the request."});
  }
})

//* 2) Groq

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0.7,
    maxTokens: 100,
})

app.post("/groqChat", async (req, res) => { 
  try {
    const { prompt } = req.body;

    const aiMsg = await llm.invoke([
    {
      role: "system",
      content: "You are Junaid's Chatbot made by Junaid Ahmed",
    },
      {
        role: "user",
        content: prompt
      },
    ])

    res.status(200).json({ response: aiMsg.content });

    
  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).json({ error: "An error occurred while processing the request."});
  }
})


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});