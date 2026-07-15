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

const {system, message, ...params} = configOptions(args, [ 
  [
    "model", 
    "m", "model", "gpt-oss-120b"
  ],
  [
    "reasoning_effort", 
    "r", "reasoning", "medium"
  ],
  [
    "system",
    "p", "system", ""
  ],
  [
    "message",
    "", "message", ""
  ]
  //vervosity
]);

if(Deno.stdin.isTerminal() && !message){
  Deno.stdout.writeSync(new TextEncoder().encode(
    ">>> "
  ));
}

const messages: OpenAI.ChatCompletionMessageParam[] = [
  {
    role: "system", 
    content: system
  },
  {
    role: "user", 
    content: message + await readStdin()
  }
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

