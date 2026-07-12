import { 
  OpenAI, 
  type ClientOptions,
} from "@openai/openai";
import { parseArgs } from "@std/cli/parse-args";
import {
  getAPIKey, 
  getBaseURL,
  readStdin
} from "@/utils.ts";
import {
  cyan, red
} from "@std/fmt/colors";
import { sendMessage } from "@/message.ts";
import {Effect, Exit, Cause} from "effect";

const args = parseArgs(Deno.args);
const model = args?.m || args?.model || "gpt-oss-120b";
Deno.stdout.write(new TextEncoder().encode(
  ">>> "
));

const messages = [
  {role: "user", "content": await readStdin()}
];

const copt: ClientOptions = {
  apiKey: getAPIKey(),
  baseURL: getBaseURL()
}

const openai = new OpenAI(copt);

const res = await sendMessage(openai, {
  model: args?.m,
  // @ts-expect-error Ignora erro que diz que o campo `name` é obrigatório no tipo 'ChatCompletionFunctionMessageParam' sendo que está deprecado na lib OpenAi e não está sendo usado nesse programa
  messages,
  reasoning_effort: "medium",
  //verbosity: "low"
});

Exit.match(res, {
  onSuccess: (res) => {
    console.log(res.choices[0])
  },
  onFailure: (cause) => {
    console.log(red(Cause.pretty(cause)))
    Deno.exit(1)
  }
})

