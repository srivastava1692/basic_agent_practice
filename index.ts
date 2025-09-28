import 'dotenv/config'
import { runLLM } from './src/llm'
import { addMessages, getMessages } from './src/memory'
import { runAgent } from './src/agent'
import { z } from 'zod'
const userMessage = process.argv[2]

if (!userMessage) {
  console.error('Please provide a message')
  process.exit(1)
}

const weatherTools = {
  name: 'get_weather',
  description: 'Get the current weather in a city',
  parameters: z.object({
    reasoning: z.string().describe('Why did you pick this tool ?'),
  }),
}

const response = await runAgent({
  userMessage,
  tools: [weatherTools],
})

console.log(response)
