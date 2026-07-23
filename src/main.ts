import { OpenAI } from "@openai/openai";
import { parseArgs } from "@std/cli/parse-args";
import { readStdin } from "@/stdin.helper.ts";
import { cyan, red } from "@std/fmt/colors";
import { ChatMessages } from "@/message.ts";
import { Cause, Exit } from "effect";
import { cliOptions } from "@/cli_options.ts";
import { setEndpointAuth } from "@/endpoint_config.ts";

const args = parseArgs(Deno.args);

const {
  system,
  message,
  apiKey,
  endpoint,
  model,
  ...params
} = cliOptions(args, [
  [
    "model",
    "m",
    "model",
    "gpt-oss-120b",
  ],
  [
    "reasoning_effort",
    "r",
    "reasoning",
    "medium",
  ],
  [
    "system",
    "s",
    "system",
    "",
  ],
  [
    "message",
    "p",
    "prompt",
    "",
  ],
  [
    "apiKey",
    "k",
    "key",
    "",
  ],
  [
    "endpoint",
    "e",
    "endpoint",
    "",
  ],
], (key, v) => {
  if (typeof v === "boolean") {
    throw new Error(`option "${key}" must have a no boolean value`);
  }
});

let readin;

if (Deno.stdin.isTerminal() && !message) {
  Deno.stdout.writeSync(new TextEncoder().encode(
    ">>> ",
  ));
  readin = await readStdin(true);
}

const openai = new OpenAI(setEndpointAuth(endpoint, apiKey));

const chat = new ChatMessages(openai, model as string);

if (system) {
  chat.addDeveloperMessage(system);
}

chat.addUserMessage(message + (readin ?? await readStdin(false)));

const res = await chat.sendMessage(params as any);

Exit.match(res, {
  onSuccess: (res) => {
    console.log(cyan(res.choices[0].message.content ?? ""));
  },
  onFailure: (cause) => {
    console.log(red(Cause.pretty(cause)));
    Deno.exit(1);
  },
});
