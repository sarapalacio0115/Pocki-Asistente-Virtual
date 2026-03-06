import { Injectable } from '@nestjs/common';
import { OpenAIService } from '../openai/openai.service';
import { TRMTool } from '../tools/trm.tool';

@Injectable()
export class ChatService {

  constructor(
    private readonly openai: OpenAIService,
    private readonly trmTool: TRMTool,
  ) {}

  async processMessage(message: string) {

    const intent = (await this.openai.detectIntent(message)) || "";

    if (intent.includes("TRM")) {

      const trm = await this.trmTool.getTRM();

      return {
        reply: trm
      };

    }

    return {
      reply: "¡Hey, tú! Pregúntame el precio del dólar hoy."
    };

  }
}
