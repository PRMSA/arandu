import {Effect, Exit, Cause} from "effect";

export function sendMessage(openai, cc: ChatCompletion){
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

