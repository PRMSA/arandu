import { Effect, Exit } from "effect";
import { OpenAI } from "@openai/openai";

export class ChatMessages {
  private messages: OpenAI.ChatCompletionMessageParam[] = [];

  constructor(
    private readonly openai: OpenAI,
    private readonly model: string,
  ) {
    return this;
  }

  addDeveloperMessage(content: string) {
    this.messages.push({ role: "developer", content });
    return this;
  }

  addUserMessage(content: string) {
    this.messages.push({ role: "user", content });
    return this;
  }

  addAssistantMessage(content: string) {
    this.messages.push({ role: "assistant", content });
    return this;
  }

  getLastMessage(role?: OpenAI.ChatCompletionMessageParam["role"]) {
    if (!role) {
      return this.messages[this.messages.length - 1];
    }
    for (let i = this.messages.length - 1; i >= 0; i--) {
      if (this.messages[i].role === role) {
        return this.messages[i];
      }
    }
    return undefined;
  }

  sendMessage(
    params?: Omit<
      OpenAI.ChatCompletionCreateParamsNonStreaming,
      "messages" | "model"
    >,
  ): Promise<Exit.Exit<OpenAI.ChatCompletion, Error>> {
    return Effect.runPromiseExit(
      Effect.tryPromise({
        try: () => {
          return this.openai.chat.completions.create({
            ...params,
            model: this.model,
            messages: this.messages,
          });
        },
        catch: (unknown) => {
          console.log(unknown);
          return new Error("Create chat");
        },
      }),
    );
  }
}
