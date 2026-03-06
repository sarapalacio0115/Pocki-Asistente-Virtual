import OpenAI from "openai";

export class OpenAIService {

  private openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  async detectIntent(message: string) {

    const completion = await this.openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
Clasifica la intención del usuario.

Si pregunta por el precio del dólar responde: TRM
Si no responde: CHAT
`
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    return completion.choices[0].message.content;
  }

}
