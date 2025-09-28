import type OpenAI from 'openai'

const get_weather = () => 'very cold. 17deg'

export const runTool = async (
  toolCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall,
  userMessage: string
) => {
  const input = {
    userMessage,
    toolArgs: JSON.parse(toolCall.function.arguments || '{}'),
  }
  switch (toolCall.function.name) {
    case 'get_weather':
      return get_weather()
    default:
      throw new Error(`Unknown tool: ${toolCall.function.name}`)
  }
}
