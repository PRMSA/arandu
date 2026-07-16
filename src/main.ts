import { OpenAI } from "@openai/openai";
import { parseArgs } from "@std/cli/parse-args";
import { readStdin } from "@/stdin.helper.ts";
import { cyan, red } from "@std/fmt/colors";
import { sendMessage } from "@/message.ts";
import { Exit, Cause } from "effect";
import { cliOptions } from "@/cli_options.ts";
import { setEndpointAuth } from "@/endpoint_config.ts";

const args = parseArgs(Deno.args);

const {system, message, ...params} = cliOptions(args, [ 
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
    "s", "system", ""
  ],
  [
    "message",
    "p", "prompt", ""
  ]
  //vervosity
], (key, v)=>{
  if(typeof v === "boolean"){
    throw new Error(`option "${key}" must have a no boolen value`)
  }
});

let readin;

if(Deno.stdin.isTerminal() && !message){
  Deno.stdout.writeSync(new TextEncoder().encode(
    ">>> "
  ));
  readin = await readStdin(true);
}


const messages: OpenAI.ChatCompletionMessageParam[] = [
  {
    role: "system", 
    content: system
  },
  {
    role: "user", 
    content: message + (readin ?? await readStdin(false))
  }
];




const openai = new OpenAI(setEndpointAuth());

const res = await sendMessage(openai, {
  messages,
  ...params
} as OpenAI.ChatCompletionCreateParamsNonStreaming);

Exit.match(res, {
  onSuccess: (res) => {
    console.log(cyan(res.choices[0].message.content))
  },
  onFailure: (cause) => {
    console.log(red(Cause.pretty(cause)))
    Deno.exit(1)
  }
})

