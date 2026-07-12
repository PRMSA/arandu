import {Effect, Exit, Cause} from "effect";
import { 
  OpenAI, 
  type ClientOptions,
} from "@openai/openai";

export async function sendMessage(openai: OpenAI, cc: OpenAI.ChatCompletionCreateParamsNonStreaming):Promise<Exit.Exit<OpenAI.ChatCompletion,Error>>{
  return Effect.runPromiseExit(
   Effect.tryPromise({
    try: () => {
      return openai.chat.completions.create(cc);
    },
    catch: (unknown)=> {
      console.log(unknown)
      return new Error("Create chat")
    }
  })
 )
}

