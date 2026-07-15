import { 
  OpenAI, 
  type ClientOptions,
} from "@openai/openai";
import { parseArgs } from "@std/cli/parse-args";
import { readStdin } from "@/utils.ts";
import { cyan, red } from "@std/fmt/colors";
import { sendMessage } from "@/message.ts";
import {Exit, Cause} from "effect";
import {configOptions} from "@/terminal-options.ts";
import { setEndpointAuth } from "@/endpoint-config.ts";

const args = parseArgs(Deno.args);

const params = configOptions(args, [ 
  [
    "model", 
    "m", "model", "gpt-oss-120b"],
  [
    "reasoning_effort", 
    "r", "reasoning", "medium"
  ],
  [
    "system_prompt",
    "p", "system", ""//possível falha?
  ]
  //vervosity
]);

if(Deno.stdin.isTerminal()){
  Deno.stdout.writeSync(new TextEncoder().encode(
    ">>> "
  ));
}

const messages: OpenAI.ChatCompletionUserMessageParam[] = [
  {role: "user", "content": await readStdin()}
];


const openai = new OpenAI(setEndpointAuth());

const res = await sendMessage(openai, {
  messages,
  ...params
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

