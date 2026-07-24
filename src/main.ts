import { OpenAI } from "@openai/openai";
import { parseArgs } from "@std/cli/parse-args";
import { readStdin } from "@/stdin.helper.ts";
import { cyan, red } from "@std/fmt/colors";
import { ChatMessages } from "@/Message.ts";
import { Cause, Exit } from "effect";
import { objectMapper } from "@/objectMapper.ts";
import { setEndpointAuth } from "@/endpoint_config.ts";

const args = parseArgs(Deno.args);

const {
  system,
  message,
  apiKey,
  endpoint,
  model,
  ...params
} = objectMapper(args, [
  {
    key: "model",
    option: "model",
    shortOption: "m",
    defaultValue: "gpt-oss-120b",
  },
  {
    key: "reasoning_effort",
    option: "reasoning",
    shortOption: "r",
    defaultValue: "medium",
  },
  {
    key: "system",
    option: "system",
    shortOption: "s",
    defaultValue: "",
  },
  {
    key: "message",
    option: "prompt",
    shortOption: "p",
    defaultValue: "",
  },
  {
    key: "apiKey",
    option: "key",
    shortOption: "k",
    defaultValue: "",
  },
  {
    key: "endpoint",
    option: "endpoint",
    shortOption: "e",
    defaultValue: "",
  },
], (key: string, v: string|boolean) => {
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
