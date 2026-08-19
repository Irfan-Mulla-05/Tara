import OpenAI from 'openai';
import dotenv from "dotenv";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const response = await client.responses.create({
  model: 'gpt-4o-mini',
  input: 'Joke releted to computer science',
});

console.log(response.output_text);